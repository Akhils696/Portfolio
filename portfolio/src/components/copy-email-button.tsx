"use client";
import { useState } from "react";
export function CopyEmailButton({ email }: { email: string }) {
  const [status, set] = useState("Copy email");
  return (
    <button
      className="copy"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          set("Copied!");
        } catch {
          set("Select the address above to copy");
        }
        setTimeout(() => set("Copy email"), 2500);
      }}
    >
      {status}
    </button>
  );
}
