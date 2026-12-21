import { Heading, SimpleGrid, Text } from "@chakra-ui/react";
import useGames from "../hooks/useGames";
import GameCard from "./GameCard";
import GameCardSkeleton from "./GameCardSkeleton";
import GameCardContainer from "./GameCardContainer";
import type { Genre } from "@/hooks/useData";
import type { GameOrdering, Platform } from "@/hooks/useGames";

interface Props {
  selectedGenre: Genre | null;
  selectedPlatform: Platform | null;
  ordering: GameOrdering;
  searchText: string;
}

const GameGrid = ({
  selectedGenre,
  selectedPlatform,
  ordering,
  searchText,
}: Props) => {
  const { games, error, isLoading } = useGames(
    selectedGenre?.id,
    selectedPlatform?.id,
    ordering,
    searchText,
  );
  const selectedFilters = [selectedPlatform?.name, selectedGenre?.name].filter(
    Boolean,
  );
  const heading = searchText
    ? `🔎 Search results for "${searchText}"`
    : selectedFilters.length
      ? `🎮 ${selectedFilters.join(" ")} Games`
      : "🎮 Games";
  const skeletons = [1, 2, 3, 4, 5, 6, 7, 8 , 9 , 10 , 11 , 12 ,13 ,14 , 15 , 16 , 17 , 18 , 19 , 20 , 21 , 23 , 24 , 25 , 26 ,27 , 28 , 29];

  return (
    <>
      <Heading fontSize="3xl">{heading}</Heading>
      {error && <Text>{error}</Text>}
      <SimpleGrid columns={{ sm: 1, lg: 3, md: 2, xl: 4 }} gap={5}>
        {isLoading &&
          skeletons.map((skeleton) => (
            <GameCardContainer key={skeleton}>
              <GameCardSkeleton/>
            </GameCardContainer>
          ))}
        {games.map((game) => (
          <GameCardContainer key={game.id}>
            <GameCard game={game} />
          </GameCardContainer>
        ))}
      </SimpleGrid>
    </>
  );
};

export default GameGrid;
