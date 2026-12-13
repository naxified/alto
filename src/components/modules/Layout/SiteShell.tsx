"use client";

import type { ReactNode } from "react";
import { useReveal } from "@/hooks/useReveal";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { useTilt } from "@/hooks/useTilt";
import { useViewProgress } from "@/hooks/useViewProgress";
import { CartDrawer } from "./CartDrawer";
import { Header } from "./Header";
import { MobileMenu } from "./MobileMenu";
import { SearchPanel } from "./SearchPanel";
import { StoreProvider } from "./StoreProvider";
import { Toast } from "./Toast";

function Reveal() {
  useSmoothScroll();
  useReveal();
  useViewProgress();
  useTilt();
  return null;
}

/** Everything around a page: header, footer slot, cart, search, menu and toasts. */
export function SiteShell({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  return (
    <StoreProvider>
      <div className="a">
        <a className="sr" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        {footer}
        <CartDrawer />
        <SearchPanel />
        <MobileMenu />
        <Toast />
        <Reveal />
      </div>
    </StoreProvider>
  );
}
