/** What the API returns when someone joins the Alto List. */
export interface ListJoin {
  email: string;
  /** 10% off the first bag. */
  code: string;
}

/** Whether an Alto List code can still be used. */
export interface CodeCheck {
  code: string;
  valid: boolean;
}
