import { Card, Image, Text, Heading, HStack } from "@chakra-ui/react";
import { Game } from "../hooks/useGames";
import { RatingGroup } from "@chakra-ui/react";
import PlatformIconList from "./PlatformIconList";
import CriticScore from "./CriticScore"
import getCroppedImageUrl from "@/services/image-url";

interface Props {
  game: Game;
}

const GameCard = ({ game }: Props) => {
  return (
    <Card.Root width="300px" borderRadius={10} overflow="hidden">
      {/* 1. Header: for the Image */}
      {game.background_image && (
        <Card.Header p={0}>
          <Image
            src={getCroppedImageUrl(game.background_image)}
            alt={game.name}
          />
        </Card.Header>
      )}
      {/* 2. Body: For the Title or other game info */}
      <Card.Body>
        <Heading fontSize="2xl">
          {game.name} ({game.released})
        </Heading>
        <HStack justify="space-between">
            <PlatformIconList platforms={game.parent_platforms.map((p) => p.platform)} />
            <CriticScore score={game.metacritic}/>
        </HStack>
      </Card.Body>
      <Card.Footer>
        <RatingGroup.Root readOnly  count={5} defaultValue={game.rating} size="md" gap="4">
          <RatingGroup.HiddenInput />
          <RatingGroup.Control />
        </RatingGroup.Root>
      </Card.Footer>
    </Card.Root>
  );
};

export default GameCard;
