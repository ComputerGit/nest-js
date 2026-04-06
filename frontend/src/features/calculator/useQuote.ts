// frontend/src/features/calculator/useQuote.ts
import { useMutation } from "@tanstack/react-query";
import httpClient from "../../infrastructure/http/client";
import type { QuoteRequest, QuoteResponse } from "./types";

const sendQuoteRequest = async (data: QuoteRequest): Promise<QuoteResponse> => {
  const response = await httpClient.post<QuoteResponse>(
    "/quotes/request",
    data,
  );
  return response.data;
};

export const useQuote = () => {
  return useMutation({
    mutationFn: sendQuoteRequest,
    onSuccess: (response) => {
      // The frontend receives the calculated price here!
      console.log("Backend calculated cost:", response.estimatedPrice);

      // Format the number to Indian Rupees (e.g., ₹9,50,000)
      const formattedPrice = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }).format(response.estimatedPrice);

      alert(`Success! Your estimated interior cost is ${formattedPrice}`);

      // TODO: Redirect to a beautiful "Thank You" page or show a Modal
    },
    onError: (error) => {
      console.error("Failed to generate quote", error);
      alert("Something went wrong. Please try again.");
    },
  });
};
