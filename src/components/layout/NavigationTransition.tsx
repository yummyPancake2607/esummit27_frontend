"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import homeStyles from "@/features/home/components/HomePage.module.css";

type TransitionPhase = "preparing" | "closing" | "opening";
type PendingNavigation = {
  href: string;
  sourcePath: string;
  resolve: () => void;
  history: boolean;
  routeChanged: boolean;
  closeFinished: boolean;
};

const NavigationContext = createContext<(href: string) => Promise<void>>(() => Promise.resolve());

export function useAnimatedNavigation() {
  return useContext(NavigationContext);
}

export function NavigationTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [phase, setPhase] = useState<TransitionPhase | null>(null);
  const activeRef = useRef(false);
  const pendingRef = useRef<PendingNavigation | null>(null);

  const navigate = useCallback((href: string) => {
    if (activeRef.current) return Promise.resolve();

    const destination = new URL(href, window.location.href);
    if (destination.origin !== window.location.origin) {
      window.location.assign(destination.href);
      return Promise.resolve();
    }

    const target = `${destination.pathname}${destination.search}${destination.hash}`;
    if (destination.pathname === pathname) {
      if (target !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
        router.push(target);
      }
      return Promise.resolve();
    }

    activeRef.current = true;
    setPhase("preparing");
    return new Promise<void>((resolve) => {
      pendingRef.current = {
        href: target,
        sourcePath: pathname,
        resolve,
        history: false,
        routeChanged: false,
        closeFinished: false,
      };
    });
  }, [pathname, router]);

  useEffect(() => {
    function handleDocumentClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.hasAttribute("download")) return;
      if (anchor.target && anchor.target !== "_self") return;

      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin) return;
      if (destination.pathname === window.location.pathname) return;

      event.preventDefault();
      if (activeRef.current) return;
      void navigate(destination.href);
    }

    document.addEventListener("click", handleDocumentClick, true);
    return () => document.removeEventListener("click", handleDocumentClick, true);
  }, [navigate]);

  useEffect(() => {
    const pending = pendingRef.current;
    if (!pending || pathname === pending.sourcePath) return;

    pending.routeChanged = true;
    if (!pending.history || pending.closeFinished) {
      pendingRef.current = null;
      pending.resolve();
      setPhase("opening");
    }
  }, [pathname]);

  useEffect(() => {
    if (phase === "preparing") {
      const frame = window.requestAnimationFrame(() => setPhase("closing"));
      return () => window.cancelAnimationFrame(frame);
    }

    if (phase === "closing") {
      const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 680;
      const timer = window.setTimeout(() => {
        const pending = pendingRef.current;
        if (!pending) return;
        if (pending.history) {
          pending.closeFinished = true;
          if (pending.routeChanged) {
            pendingRef.current = null;
            pending.resolve();
            setPhase("opening");
          }
          return;
        }
        router.push(pending.href);
      }, duration);
      return () => window.clearTimeout(timer);
    }

    if (phase === "opening") {
      const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 900;
      const timer = window.setTimeout(() => {
        setPhase(null);
        activeRef.current = false;
      }, duration);
      return () => window.clearTimeout(timer);
    }
  }, [phase, router]);

  useEffect(() => {
    function handlePopState() {
      if (activeRef.current || window.location.pathname === pathname) return;
      activeRef.current = true;
      pendingRef.current = {
        href: `${window.location.pathname}${window.location.search}${window.location.hash}`,
        sourcePath: pathname,
        resolve: () => {},
        history: true,
        routeChanged: false,
        closeFinished: false,
      };
      setPhase("preparing");
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [pathname]);

  return (
    <NavigationContext.Provider value={navigate}>
      {children}
      {phase ? (
        <div
          className={`${homeStyles.shutterStage} ${homeStyles.navigationShutter}`}
          data-state={phase}
          aria-hidden="true"
        >
          <div className={homeStyles.shutterViewport}>
            <div className={homeStyles.roller} />
            <div className={homeStyles.shutter}>
              <div className={homeStyles.shutterTexture} />
              <div className={homeStyles.shutterEdge} />
            </div>
            <div className={homeStyles.railLeft} />
            <div className={homeStyles.railRight} />
          </div>
        </div>
      ) : null}
    </NavigationContext.Provider>
  );
}
