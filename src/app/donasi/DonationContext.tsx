import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { DonationPurposeId } from "../../data/donasi";
import { DonationDialog } from "./DonationDialog";

export interface DonationInit {
  purposeId?: DonationPurposeId;
  amount?: number;
}

interface DonationContextValue {
  openDonation: (init?: DonationInit) => void;
}

const DonationContext = createContext<DonationContextValue | null>(null);

export function DonationProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [init, setInit] = useState<DonationInit>({});
  // Setiap pembukaan memulai dialog dari langkah 1 dengan isian baru.
  const [session, setSession] = useState(0);

  const openDonation = useCallback((next?: DonationInit) => {
    setInit(next ?? {});
    setSession((s) => s + 1);
    setOpen(true);
  }, []);

  const value = useMemo(() => ({ openDonation }), [openDonation]);

  return (
    <DonationContext.Provider value={value}>
      {children}
      <DonationDialog
        key={session}
        open={open}
        onOpenChange={setOpen}
        initialPurposeId={init.purposeId}
        initialAmount={init.amount}
      />
    </DonationContext.Provider>
  );
}

export function useDonation(): DonationContextValue {
  const ctx = useContext(DonationContext);
  if (!ctx) throw new Error("useDonation harus dipakai di dalam <DonationProvider>.");
  return ctx;
}
