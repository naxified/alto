import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderLookup } from "@/components/modules/Order/OrderLookup";

export const metadata: Metadata = {
  title: "Track your order",
  description: "Find your Alto order with its number and email to see when it roasts and when it arrives.",
};

/** Reads ?n= so the link on the thank-you screen fills in the order number. */
async function LookupFromLink({ searchParams }: { searchParams: PageProps<"/orders">["searchParams"] }) {
  const { n } = await searchParams;
  const number = typeof n === "string" && /^AL-[A-Z0-9]{6}$/i.test(n) ? n.toUpperCase() : "";
  return <OrderLookup key={number} initialNumber={number} />;
}

export default function OrdersPage({ searchParams }: PageProps<"/orders">) {
  return (
    <div className="y yp">
      <section className="pg">
        <div className="wrap">
          <div className="pg-head">
            <p className="ykick">Orders</p>
            <h1 className="yd">Track your order.</h1>
            <p>Enter the order number from your receipt and the email you used. You can cancel any order until it starts roasting on Tuesday.</p>
          </div>
          <Suspense fallback={<OrderLookup />}>
            <LookupFromLink searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
