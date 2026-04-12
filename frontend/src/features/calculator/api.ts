// features/calculator/api.ts
import httpClient from "../../infrastructure/http/client"; // Default import
import type { QuoteRequest, QuoteResponse } from "./types";

export const sendQuoteRequest = async (
  data: QuoteRequest,
): Promise<QuoteResponse> => {
  return httpClient.post("/quotes/request", data) as Promise<QuoteResponse>;
};
