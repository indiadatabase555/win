// components/ui/Breadcrumb.tsx — Accessible breadcrumb component
import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BreadcrumbItem } from "@/types";

interface Props {
  items: BreadcrumbItem[];
  className?: string;
  light?: boolean; // white text for dark backgrounds
}

export default function Breadcrumb({ items, className, light = false }: Props) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("flex items-center", className)}
      itemScope
      itemType="https://schema.org/BreadcrumbList"
    >
      <ol className="flex items-center flex-wrap gap-1">
        {/* Home icon */}
        <li
          itemProp="itemListElement"
          itemScope
          itemType="https://schema.org/ListItem"
          className="flex items-center"
        >
          <Link
            href="/"
            itemProp="item"
            className={cn(
              "flex items-center gap-1 text-sm transition-colors hover:underline",
              light ? "text-blue-200 hover:text-white" : "text-gray-500 hover:text-brand-600"
            )}
          >
            <Home className="w-3.5 h-3.5" aria-hidden="true" />
            <span itemProp="name" className="sr-only">Home</span>
          </Link>
          <meta itemProp="position" content="1" />
        </li>

        {items.map((item, index) => (
          <li
            key={item.url}
            itemProp="itemListElement"
            itemScope
            itemType="https://schema.org/ListItem"
            className="flex items-center gap-1"
          >
            <ChevronRight
              className={cn("w-3.5 h-3.5 flex-shrink-0", light ? "text-blue-400" : "text-gray-300")}
              aria-hidden="true"
            />
            {index < items.length - 1 ? (
              <Link
                href={item.url}
                itemProp="item"
                className={cn(
                  "text-sm transition-colors hover:underline",
                  light ? "text-blue-200 hover:text-white" : "text-gray-500 hover:text-brand-600"
                )}
              >
                <span itemProp="name">{item.name}</span>
              </Link>
            ) : (
              <span
                itemProp="name"
                className={cn(
                  "text-sm font-medium",
                  light ? "text-white" : "text-gray-800"
                )}
                aria-current="page"
              >
                {item.name}
              </span>
            )}
            <meta itemProp="position" content={String(index + 2)} />
          </li>
        ))}
      </ol>
    </nav>
  );
}
