import type { ReactNode } from "react";
import { ManagedLegalPage } from "@/components/ManagedLegalPage";

export default function LegalLayout({ children }: { children: ReactNode }) {
  return <ManagedLegalPage policy="cozyColony">{children}</ManagedLegalPage>;
}
