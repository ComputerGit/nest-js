// features/calculator/api.ts
import httpClient from "../../infrastructure/http/client"; // Default import
import type { QuoteRequest, QuoteResponse } from "./types";

export const sendQuoteRequest = async (
  data: QuoteRequest,
): Promise<QuoteResponse> => {
  // Note: Check if your backend expects '/quotes/request' or just '/quotes'
  const response = await httpClient.post<QuoteResponse>(
    "/quotes/request",
    data,
  );
  return response.data;
};
