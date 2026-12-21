import axios from "axios";

const apiKey = import.meta.env.VITE_RAWG_API_KEY?.trim();

if (!apiKey) {
  throw new Error(
    "Missing VITE_RAWG_API_KEY. Add it to .env.local or your hosting environment variables.",
  );
}

const apiClient = axios.create({
  baseURL: "https://api.rawg.io/api",
  params: { key: apiKey },
});

export default apiClient;