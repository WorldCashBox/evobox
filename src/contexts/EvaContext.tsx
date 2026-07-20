"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { trackEvaOpen } from "@/lib/yandex-metrika";

type EvaContextType = {
  isOpen: boolean;
  skipWelcome: boolean;
  openEva: (skipWelcome?: boolean) => void;
  closeEva: () => void;
};

const EvaContext = createContext<EvaContextType | undefined>(undefined);

export function EvaProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [skipWelcome, setSkipWelcome] = useState(false);

  const openEva = (skip = false) => {
    setSkipWelcome(skip);
    setIsOpen(true);
    trackEvaOpen();
  };

  const closeEva = () => {
    setIsOpen(false);
    setSkipWelcome(false);
  };

  return (
    <EvaContext.Provider value={{ isOpen, skipWelcome, openEva, closeEva }}>
      {children}
    </EvaContext.Provider>
  );
}

export function useEva() {
  const context = useContext(EvaContext);
  if (!context) {
    throw new Error("useEva must be used within EvaProvider");
  }
  return context;
}
