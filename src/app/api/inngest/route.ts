// Global shim for environments where localStorage is defined but broken
if (typeof global !== 'undefined' && typeof (global as any).localStorage !== 'undefined') {
  const ls = (global as any).localStorage;
  if (typeof ls.getItem !== 'function') {
    (global as any).localStorage = {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {},
      clear: () => {},
      length: 0,
      key: () => null,
    };
  }
}

import { serve } from "inngest/next";

import { inngest } from "@/inngest/client";
import { meetingsProcessing } from "@/inngest/functions";

// Create an API that serves zero functions
export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [
    meetingsProcessing,
  ],
});
