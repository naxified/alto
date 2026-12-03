"use client";

import { useState, useTransition } from "react";
import { joinListAction } from "@/app/_action";
import { Torn } from "@/components/shared/Torn";
import { FloatingBeans } from "./FloatingBeans";
import { Split } from "@/components/shared/Split";

/** The Alto List sign-up: 10% off the first bag, shown as a code once you join. */
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [code, setCode] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const join = (e: React.FormEvent) => {
    e.preventDefault();
    start(async () => {
      const res = await joinListAction(email);
      if (res.success) setCode(res.data.code);
      else setErr(res.message);
    });
  };

  return (
    <section className="yn" aria-labelledby="nl-h">
      <Torn edge={2} top />
      <FloatingBeans set="band" />
      <div className="yw yn-in">
        <p className="ykick ykick-l">The Alto List</p>
        <h2 id="nl-h" className="yd yn-h" data-in>
          <em>
            <Split text="Start Higher." />
          </em>{" "}
          <Split text="10% Off Your First Bag" from={2} />
        </h2>
        <p className="yn-p">New harvests, brew guides and first pick of rare small lots. One email a week, never more.</p>
        <div className="yn-form">
          {code ? (
            <div className="ok-box" role="status">
              <b>Welcome to Alto.</b>
              <p>Use this code on your first order.</p>
              <span className="code">{code}</span>
            </div>
          ) : (
            <>
              <form className="nl" onSubmit={join} noValidate>
                <label className="sr" htmlFor="nl-mail">
                  Email address
                </label>
                <input
                  id="nl-mail"
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => (setEmail(e.target.value), setErr(""))}
                  autoComplete="email"
                />
                <button className="ybtn" type="submit" disabled={pending}>
                  {pending ? "Joining…" : "Get 10% Off"}
                </button>
              </form>
              {err && (
                <p className="err" role="alert">
                  {err}
                </p>
              )}
              <p className="fine">No spam. Unsubscribe in one click.</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
