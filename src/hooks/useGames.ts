import { useEffect, useState } from "react";
import apiClient from "../services/api-client";
import { CanceledError } from "axios";

export interface Platform {
  id: number;
  slug: string;
  name: string;
}

export interface Game {
  id: number;
  name: string;
  background_image: string | null;
  released: string | null;
  parent_platforms: { platform: Platform }[] | null;
  rating: number;
  metacritic: number | null;
}

export type GameOrdering =
  | ""
  | "-added"
  | "name"
  | "-released"
  | "-rating"
  | "-metacritic";

interface FetchGamesResponse {
  count: number;
  results: Game[];
}

const useGames = (
  genreId?: number,
  platformId?: number,
  ordering: GameOrdering = "",
  searchText = "",
) => {
  const [games, setGames] = useState<Game[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    setGames([]);
    apiClient
      .get<FetchGamesResponse>("/games", {
        params: {
          genres: genreId,
          parent_platforms: platformId,
          ordering: ordering || undefined,
          search: searchText || undefined,
        },
        signal: controller.signal,
      })
      .then((res) => {
        setGames(res.data.results);
        setLoading(false);
      })
      .catch((err) => {
        if (err instanceof CanceledError) return;
        setError(err.message);
        setLoading(false);
      });
    return () => controller.abort();
  }, [genreId, platformId, ordering, searchText]);

  return { games, error, isLoading };
};

export default useGames;
