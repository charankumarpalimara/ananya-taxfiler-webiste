import React, { createContext, useContext, useState, useCallback, useMemo, Dispatch, SetStateAction, ReactNode } from "react";
import RegisterModal from "../components/RegisterModal";

export interface RegisterModalContextValue {
  isOpen: boolean;
  modalStep: number;
  setModalStep: Dispatch<SetStateAction<number>>;
  initialMode: string;
  openRegisterModal: (step?: number, mode?: string) => void;
  closeRegisterModal: () => void;
}

const defaultValue: RegisterModalContextValue = {
  isOpen: false,
  modalStep: 1,
  setModalStep: () => {},
  initialMode: "register",
  openRegisterModal: () => {},
  closeRegisterModal: () => {},
};

const RegisterModalContext = createContext<RegisterModalContextValue>(defaultValue);

export function RegisterModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [modalStep, setModalStep] = useState(1);
  const [initialMode, setInitialMode] = useState("register");

  const openRegisterModal = useCallback((step = 1, mode = "register") => {
    setModalStep(step);
    setInitialMode(mode);
    setIsOpen(true);
  }, []);

  const closeRegisterModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const contextValue = useMemo(() => ({
    isOpen,
    modalStep,
    setModalStep,
    initialMode,
    openRegisterModal,
    closeRegisterModal,
  }), [isOpen, modalStep, initialMode, openRegisterModal, closeRegisterModal]);

  return (
    <RegisterModalContext.Provider value={contextValue}>
      {children}
      <RegisterModal />
    </RegisterModalContext.Provider>
  );
}

export function useRegisterModal() {
  const context = useContext(RegisterModalContext);
  return context || defaultValue;
}
