import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import { registerRaf, startFrameLoop } from "../lib/frameLoop.js";

const UIContext = createContext(null);

/**
 * Owns everything that is global to the page shell:
 * smooth scrolling (Lenis), reference-counted scroll locking, the menu/modal
 * open state, and the `ready` flag the loader flips when it hands over.
 */
export function UIProvider({ children }) {
  const lenisRef = useRef(null);
  const lockCount = useRef(0);

  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const lenis = new Lenis({ smoothWheel: true });
    lenisRef.current = lenis;

    const unregister = registerRaf((time) => lenis.raf(time));
    startFrameLoop();

    return () => {
      unregister();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const lockScroll = useCallback(() => {
    lockCount.current += 1;
    if (lockCount.current === 1) {
      lenisRef.current?.stop();
      document.documentElement.classList.add("scroll-locked");
    }
  }, []);

  const unlockScroll = useCallback(() => {
    lockCount.current = Math.max(0, lockCount.current - 1);
    if (lockCount.current === 0) {
      lenisRef.current?.start();
      document.documentElement.classList.remove("scroll-locked");
    }
  }, []);

  const scrollTo = useCallback((target, options) => {
    lenisRef.current?.scrollTo(target, { offset: 0, ...options });
  }, []);

  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  // Escape closes the modal first, then the menu.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      if (modalOpen) closeModal();
      else if (menuOpen) closeMenu();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [modalOpen, menuOpen, closeModal, closeMenu]);

  const value = useMemo(
    () => ({
      ready,
      setReady,
      lockScroll,
      unlockScroll,
      scrollTo,
      menuOpen,
      openMenu,
      closeMenu,
      modalOpen,
      openModal,
      closeModal,
    }),
    [ready, lockScroll, unlockScroll, scrollTo, menuOpen, openMenu, closeMenu, modalOpen, openModal, closeModal]
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
  const context = useContext(UIContext);
  if (!context) throw new Error("useUI must be used inside <UIProvider>");
  return context;
}

/** Convenience selector — the loader-finished gate used by entrance animations. */
export function useReady() {
  return useUI().ready;
}

/** Lock page scrolling while `active` is true (menu, modal, loader). */
export function useScrollLock(active) {
  const { lockScroll, unlockScroll } = useUI();
  useEffect(() => {
    if (!active) return;
    lockScroll();
    return unlockScroll;
  }, [active, lockScroll, unlockScroll]);
}
