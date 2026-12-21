import { useEffect, useState } from "react";
import { Grid, GridItem, HStack, VStack } from "@chakra-ui/react";
import NavBar from "./components/NavBar";
import GameGrid from "./components/GameGrid";
import GenreList from "./components/GenreList";
import OrderBySelector from "./components/OrderBySelector";
import PlatformSelector from "./components/PlatformSelector";
import type { Genre } from "@/hooks/useData";
import type { GameOrdering, Platform } from "@/hooks/useGames";

const App = () => {
  const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>(
    null,
  );
  const [ordering, setOrdering] = useState<GameOrdering>("");
  const [searchText, setSearchText] = useState("");
  const [debouncedSearchText, setDebouncedSearchText] = useState("");

  useEffect(() => {
    const timeoutId = window.setTimeout(
      () => setDebouncedSearchText(searchText.trim()),
      300,
    );
    return () => window.clearTimeout(timeoutId);
  }, [searchText]);

  return (
    <Grid
      templateAreas={{
        base: '"nav" "main"',
        lg: '"nav nav" "aside main"',
      }}
    >
      <GridItem area="nav">
        <NavBar searchText={searchText} onSearchTextChange={setSearchText} />
      </GridItem>
      <GridItem
        area="aside"
        display={{ base: "none", lg: "block" }}
        paddingX={5}
      >
        <GenreList
          selectedGenre={selectedGenre}
          onSelectGenre={setSelectedGenre}
        />
      </GridItem>
      <GridItem area="main">
        <VStack align="stretch" gap={5}>
          <HStack gap={5} flexWrap="wrap">
            <PlatformSelector
              selectedPlatform={selectedPlatform}
              onSelectPlatform={setSelectedPlatform}
            />
            <OrderBySelector ordering={ordering} onChange={setOrdering} />
          </HStack>
          <GameGrid
            selectedGenre={selectedGenre}
            selectedPlatform={selectedPlatform}
            ordering={ordering}
            searchText={debouncedSearchText}
          />
        </VStack>
      </GridItem>
    </Grid>
  );
};

export default App;
