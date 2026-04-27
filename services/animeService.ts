import { FetchAnimesResponse } from "../types/anime";

const API_KEY = process.env.NEXT_PUBLIC_RAPIDAPI_KEY || "";
const API_HOST = process.env.NEXT_PUBLIC_RAPIDAPI_HOST || "";
const BASE_URL = `https://${API_HOST}/anime`;

export const animeService = {
  fetchAnimes: async (
    page: number,
    size: number,
    search?: string
  ): Promise<FetchAnimesResponse> => {
    try {
      const params = new URLSearchParams({
        page: String(page),
        size: String(size),
      });

      if (search && search.trim()) {
        params.set("search", search.trim());
      }

      const response = await fetch(`${BASE_URL}?${params.toString()}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "x-rapidapi-host": API_HOST,
          "x-rapidapi-key": API_KEY,
        },
      });

      if (!response.ok) {
        throw new Error("Falha na requisição. Status: " + response.status);
      }

      const data: FetchAnimesResponse = await response.json();
      return data;
    } catch (error) {
      console.error("Erro no fetchAnimes:", error);
      throw error;
    }
  },
};
