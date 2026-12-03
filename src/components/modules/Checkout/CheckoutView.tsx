"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/components/modules/Layout/StoreProvider";
import { Icon } from "@/components/shared/Icon";
import { checkoutTotals } from "@/lib/checkoutTotals";
import { money2 } from "@/lib/money";
import { AddressFields } from "./AddressFields";
import { CheckoutSummary } from "./CheckoutSummary";
import { ListCodeField } from "./ListCodeField";
import { OrderPlaced } from "./OrderPlaced";
import { useCheckout } from "./useCheckout";

export function CheckoutView() {
  const { cart, count, ready, clear } = useStore();
  const [code, setCode] = useState<string | null>(null);
  const co = useCheckout(cart, code, clear);
  const totals = checkoutTotals(cart, !!code);

  if (co.placed) return <OrderPlaced order={co.placed} />;

  // The cart lives in the browser, so wait for it instead of flashing "empty".
  if (!ready) return <div className="min-h-[60vh]" aria-busy="true" />;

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
    <>
      <div className="pg-head">
        <p className="ykick">Checkout</p>
        <h1 className="yd">Almost there.</h1>
        <p>Fresh from Tuesday&apos;s roast. Shipping is free over $40 and on every membership delivery.</p>
      </div>
      <div className="co">
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            co.submit();
          }}
        >
          <AddressFields form={co.form} invalid={co.invalid} set={co.set} />
          <ListCodeField applied={code} onApply={setCode} />
          {co.error && (
            <p className="form-err mt-4" role="alert">
              {co.error}
            </p>
          )}
          <button className="ybtn ybtn-dark btn-block" type="submit" disabled={co.pending}>
            <span>{co.pending ? "Placing your order" : `Place order · ${money2(totals.total)}`}</span>
            <Icon name="arrow" small />
          </button>
          <p className="co-note text-center">This is a demo store. No card is charged and your order is saved as pending.</p>
        </form>
        <CheckoutSummary cart={cart} totals={totals} code={code} />
      </div>
    </>
  );
}
