import { httpClient } from "@/lib/httpClient";
import type { CodeCheck, ListJoin } from "@/types/list.types";
import type { ListInput } from "@/zod/list.validation";

export const listService = {
  join: (body: ListInput) => httpClient.post<ListJoin>("/list", body),
  checkCode: (code: string) => httpClient.get<CodeCheck>(`/list/codes/${encodeURIComponent(code)}`),
};
