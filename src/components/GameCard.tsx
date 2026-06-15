import { Card, Image, Text, Heading } from "@chakra-ui/react";
import { Game } from "../hooks/useGames";
import { RatingGroup } from "@chakra-ui/react";
import PlatformIconList from "./PlatformIconList";

interface Props {
  game: Game;
}

const GameCard = ({ game }: Props) => {
  return (
    <Card.Root width="300px" borderRadius={10} overflow="hidden">
      {/* 1. Header: for the Image */}
      <Card.Header p={0}>
        <Image src={game.background_image} alt={game.name} />
      </Card.Header>
      {/* 2. Body: For the Title or other game info */}
      <Card.Body>
        <Heading fontSize="2xl">
          {game.name} ({game.released})
        </Heading>
        <Card.Description>
            <PlatformIconList platforms={game.parent_platforms.map(p=>p.platform)}/>
        </Card.Description>
        <RatingGroup.Root readOnly  count={5} defaultValue={game.rating} size="md" gap="4">
          <RatingGroup.HiddenInput />
          <RatingGroup.Control />
        </RatingGroup.Root>
      </Card.Body>
      {/* 3. Footer: Great for buttons or ratings */}
      <Card.Footer>
        {/* Can add extra info here, like a platform list later! */}
      </Card.Footer>
    </Card.Root>
  );
};

export default GameCard;
