"use client";

import { useEffect } from "react";
import { readLeadSource } from "@/lib/attribution";

export function AttributionCapture() {
  useEffect(() => {
    readLeadSource();
  }, []);
  return null;
}
