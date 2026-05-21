// app/api/webhook/route.ts — Payment fulfillment webhook handler
import { NextRequest, NextResponse } from "next/server";
import type { WebhookPayload, ApiResponse } from "@/types";

// In-memory store for demo (replace with real DB: Prisma/Supabase/MongoDB)
const orderStore = new Map<string, OrderRecord>();
const keyInventory = new Map<string, string[]>(); // productId → available keys

interface OrderRecord {
  id: string;
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  deliveryStatus: "pending" | "sent" | "delivered";
  deliveredKeys: Array<{ productId: string; key: string; deliveredAt: string }>;
  updatedAt: string;
}

// Seed demo inventory (in production, load from DB)
function getOrSeedInventory(productId: string): string[] {
  if (!keyInventory.has(productId)) {
    // Demo keys — never expose real keys this way
    keyInventory.set(productId, [
      `DEMO1-XXXXX-XXXXX-XXXXX-${productId.slice(0, 5).toUpperCase()}`,
      `DEMO2-XXXXX-XXXXX-XXXXX-${productId.slice(0, 5).toUpperCase()}`,
    ]);
  }
  return keyInventory.get(productId)!;
}

async function verifyWebhookSignature(
  body: string,
  signature: string | null,
  secret: string
): Promise<boolean> {
  if (!signature || !secret) return process.env.NODE_ENV === "development";
  try {
    // Razorpay HMAC-SHA256 verification
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );
    const sigBytes = Buffer.from(signature, "hex");
    const bodyBytes = encoder.encode(body);
    return crypto.subtle.verify("HMAC", key, sigBytes, bodyBytes);
  } catch {
    return false;
  }
}

async function deliverLicenseKeys(orderId: string, productIds: string[]) {
  const keys: Array<{ productId: string; key: string }> = [];

  for (const pid of productIds) {
    const inventory = getOrSeedInventory(pid);
    const key = inventory.pop();
    if (key) {
      keys.push({ productId: pid, key });
    } else {
      // Alert: out of stock — in production, send Slack/email alert
      console.error(`[Webhook] Key inventory EMPTY for product: ${pid}`);
    }
  }

  // TODO: Replace with real email sending (SendGrid / AWS SES / Resend)
  console.log(`[Webhook] Delivering ${keys.length} keys for order ${orderId}:`, keys);

  // Simulate email delivery
  await simulateEmailDelivery(orderId, keys);
  return keys;
}

async function simulateEmailDelivery(
  orderId: string,
  keys: Array<{ productId: string; key: string }>
) {
  // In production: call Resend/SendGrid API
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.emails.send({
  //   from: "DigiWorld4U <noreply@digiworld4u.in>",
  //   to: customerEmail,
  //   subject: `Your License Keys — Order ${orderId}`,
  //   html: renderEmailTemplate(orderId, keys),
  // });
  console.log(`[Webhook] Email queued for order ${orderId} with ${keys.length} keys`);
}

export async function POST(request: NextRequest) {
  let body: string;
  try {
    body = await request.text();
  } catch {
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to read request body" },
      { status: 400 }
    );
  }

  // Verify webhook signature (Razorpay sends: x-razorpay-signature)
  const signature = request.headers.get("x-razorpay-signature");
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET ?? "";

  const isValid = await verifyWebhookSignature(body, signature, secret);
  if (!isValid && process.env.NODE_ENV !== "development") {
    console.warn("[Webhook] Invalid signature attempt");
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Invalid webhook signature" },
      { status: 401 }
    );
  }

  let payload: WebhookPayload;
  try {
    payload = JSON.parse(body) as WebhookPayload;
  } catch {
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  const { event, orderId, amount, currency, paymentId, metadata } = payload;
  console.log(`[Webhook] Event: ${event} | Order: ${orderId} | Payment: ${paymentId}`);

  switch (event) {
    case "payment.success": {
      // 1. Load or init order record
      let record = orderStore.get(orderId) ?? {
        id: orderId,
        paymentStatus: "pending" as const,
        deliveryStatus: "pending" as const,
        deliveredKeys: [],
        updatedAt: new Date().toISOString(),
      };

      // Idempotency check — don't double-deliver
      if (record.paymentStatus === "paid") {
        console.log(`[Webhook] Order ${orderId} already processed — skipping.`);
        return NextResponse.json<ApiResponse>({ success: true, message: "Already processed" });
      }

      // 2. Mark as paid
      record.paymentStatus = "paid";
      record.updatedAt = new Date().toISOString();

      // 3. Deliver license keys
      // In production, parse product IDs from order metadata
      const productIds: string[] = metadata?.productIds
        ? metadata.productIds.split(",")
        : ["win11pro"]; // demo fallback

      try {
        const deliveredKeys = await deliverLicenseKeys(orderId, productIds);
        record.deliveredKeys = deliveredKeys.map((k) => ({
          ...k,
          deliveredAt: new Date().toISOString(),
        }));
        record.deliveryStatus = "sent";
      } catch (err) {
        console.error(`[Webhook] Key delivery failed for order ${orderId}:`, err);
        // Don't fail the webhook — queue for retry instead
        // await retryQueue.add({ orderId, productIds });
      }

      // 4. Persist record
      record.updatedAt = new Date().toISOString();
      orderStore.set(orderId, record);

      return NextResponse.json<ApiResponse>({
        success: true,
        message: `Order ${orderId} processed. ${record.deliveredKeys.length} key(s) delivered.`,
        data: { orderId, deliveredCount: record.deliveredKeys.length },
      });
    }

    case "payment.failed": {
      const record = orderStore.get(orderId);
      if (record) {
        record.paymentStatus = "failed";
        record.updatedAt = new Date().toISOString();
        orderStore.set(orderId, record);
      }
      console.warn(`[Webhook] Payment FAILED for order ${orderId}`);
      return NextResponse.json<ApiResponse>({
        success: true,
        message: `Payment failed for order ${orderId} recorded.`,
      });
    }

    case "payment.refunded": {
      const record = orderStore.get(orderId);
      if (record) {
        record.paymentStatus = "refunded";
        record.updatedAt = new Date().toISOString();
        orderStore.set(orderId, record);
      }
      console.log(`[Webhook] Refund processed for order ${orderId}`);
      // TODO: Invalidate delivered keys in Microsoft VLSC / vendor portal
      return NextResponse.json<ApiResponse>({
        success: true,
        message: `Refund for order ${orderId} recorded.`,
      });
    }

    default:
      return NextResponse.json<ApiResponse>(
        { success: false, error: `Unknown event type: ${event}` },
        { status: 400 }
      );
  }
}

// GET handler for order status lookup (internal use)
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const orderId = searchParams.get("orderId");

  if (!orderId) {
    return NextResponse.json<ApiResponse>(
      { success: false, error: "orderId query param required" },
      { status: 400 }
    );
  }

  const record = orderStore.get(orderId);
  if (!record) {
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Order not found" },
      { status: 404 }
    );
  }

  return NextResponse.json<ApiResponse>({
    success: true,
    data: {
      id: record.id,
      paymentStatus: record.paymentStatus,
      deliveryStatus: record.deliveryStatus,
      keyCount: record.deliveredKeys.length,
      updatedAt: record.updatedAt,
    },
  });
}
