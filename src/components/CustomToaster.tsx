"use client";

import React from "react";
import { toast, Toaster as SonnerToaster } from "sonner";

function sanitize(val: any): any {
  if (val && typeof val === "object" && !React.isValidElement(val)) {
    if (typeof val.message === "string") return val.message;
    if (typeof val.detail === "string") return val.detail;
    if (typeof val.error === "string") return val.error;
    if (typeof val.code === "string" && typeof val.message === "string") {
      return `${val.code}: ${val.message}`;
    }
    // Handle options object passed as second argument to toast(...)
    if (
      "id" in val ||
      "duration" in val ||
      "position" in val ||
      "style" in val ||
      "className" in val ||
      "description" in val ||
      "icon" in val
    ) {
      if (val.description && typeof val.description === "object" && !React.isValidElement(val.description)) {
        return { ...val, description: sanitize(val.description) };
      }
      return val;
    }
    try {
      return JSON.stringify(val);
    } catch {
      return String(val);
    }
  }
  return val;
}

function sanitizeArgs(args: any[]): any[] {
  return args.map((arg) => sanitize(arg));
}

// Monkey-patch sonner's toast methods once on client side so objects are never rendered as React children
if (typeof window !== "undefined") {
  const methods = ["error", "success", "info", "warning", "message", "loading"] as const;

  methods.forEach((method) => {
    const original = (toast as any)[method];
    if (typeof original === "function" && !(original as any).__patched) {
      const patched = (...args: any[]) => {
        return original(...sanitizeArgs(args));
      };
      patched.__patched = true;
      (toast as any)[method] = patched;
    }
  });
}

export function CustomToaster() {
  return <SonnerToaster position="top-right" richColors />;
}
