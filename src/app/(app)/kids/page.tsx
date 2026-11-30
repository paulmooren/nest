"use client";

import { KidsPage } from "@/components/kids/kids-page";
import { ModuleGate } from "@/components/use-modules";

export default function Kids() {
  return (
    <ModuleGate module="kids">
      <KidsPage />
    </ModuleGate>
  );
}
