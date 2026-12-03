"use client";

import Link from "next/link";
import { useStore } from "@/components/modules/Layout/StoreProvider";
import { useHydrated } from "@/hooks/useHydrated";

export function CheckoutView() {
  const { count } = useStore();
  const hydrated = useHydrated();

  // The cart lives in the browser, so wait for it instead of flashing "empty".
  if (!hydrated) return <div className="min-h-[60vh]" aria-busy="true" />;

  if (count === 0) {
    return (
      <div className="co-empty">
        <b>Your cart is empty</b>
        <p>Pick a coffee from higher ground to check out.</p>
        <Link className="ybtn ybtn-dark" href="/coffee/summit">
          Shop coffee
        </Link>
      </div>
    );
  }

  return (
    <div className="pg-head">
      <p className="ykick">Checkout</p>
      <h1 className="yd">Almost there.</h1>
      <p>Fresh from Tuesday&apos;s roast. Shipping is free over $40 and on every membership delivery.</p>
    </div>
  );
}
