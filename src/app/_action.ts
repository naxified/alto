"use server";

import { attempt } from "@/lib/action";
import { getEnv } from "@/lib/env";
import { listService } from "@/services/list.services";
import type { ActionResult } from "@/types/api.types";
import type { ListJoin } from "@/types/list.types";
import { listSchema } from "@/zod/list.validation";

/** Joins the Alto List and returns the first-bag code. Without an API it hands out the concept code. */
export async function joinListAction(email: string): Promise<ActionResult<ListJoin>> {
  const parsed = listSchema.safeParse({ email });
  if (!parsed.success) return { success: false, message: parsed.error.issues[0].message };
  if (!getEnv().apiUrl) return { success: true, message: "Welcome to Alto.", data: { email: parsed.data.email, code: "ALTO10" } };
  return attempt(() => listService.join(parsed.data), "Welcome to Alto.");
}
