import { httpClient } from "@/lib/httpClient";
import type { ListJoin } from "@/types/list.types";
import type { ListInput } from "@/zod/list.validation";

export const listService = {
  join: (body: ListInput) => httpClient.post<ListJoin>("/list", body),
};
