"use client";

import { useState, useTransition } from "react";
import { checkCode } from "@/app/checkout/_action";

interface Props {
  applied: string | null;
  onApply: (code: string | null) => void;
}

/** Lets an Alto List member apply their 10% first-bag code before paying. */
export function ListCodeField({ applied, onApply }: Props) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  const apply = () => {
    setError("");
    start(async () => {
      const res = await checkCode(code);
      if (!res.success) return setError(res.message);
      if (!res.data.valid) return setError("That code is not valid or was already used.");
      onApply(res.data.code);
    });
  };

  if (applied) {
    return (
      <div className="co-card">
        <h3>Alto List code</h3>
        <p className="code-ok" role="status">
          {applied} is on. You save 10% on one-time bags.
        </p>
        <button type="button" className="text-link" onClick={() => onApply(null)}>
          Remove code
        </button>
      </div>
    );
  }

  return (
    <div className="co-card">
      <h3>Alto List code</h3>
      <div className="code-row">
        <label className="sr" htmlFor="co-code">
          Alto List code
        </label>
        <input id="co-code" placeholder="ALTO10-XXXX" value={code} onChange={(e) => setCode(e.target.value)} aria-invalid={!!error} />
        <button type="button" className="ybtn ybtn-line" onClick={apply} disabled={pending || code.trim().length < 4}>
          {pending ? "Checking" : "Apply"}
        </button>
      </div>
      {error && (
        <p className="form-err mt-2" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
