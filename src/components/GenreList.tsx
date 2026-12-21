import { Button, HStack, Image, List, Spinner, Text } from "@chakra-ui/react";
import useData, { type Genre } from "@/hooks/useData";
import getCroppedImageUrl from "@/services/image-url";

interface Props {
  selectedGenre: Genre | null;
  onSelectGenre: (genre: Genre | null) => void;
}

function GenreList({ selectedGenre, onSelectGenre }: Props) {
  const { data: genres, error, isLoading } = useData<Genre>("/genres");

  if (isLoading) return <Spinner />;
  if (error) return <Text color="red.500">{error}</Text>;

  return (
    <List.Root>
      <List.Item paddingY="5px">
        <Button
          fontSize="lg"
          variant="plain"
          fontWeight={selectedGenre ? "normal" : "bold"}
          onClick={() => onSelectGenre(null)}
        >
          All genres
        </Button>
      </List.Item>
      {genres.map((genre) => (
        <List.Item key={genre.id} paddingY="5px">
          <HStack>
            {genre.image_background && (
              <Image
                boxSize="32px"
                borderRadius={8}
                src={getCroppedImageUrl(genre.image_background)}
                alt={genre.name}
              />
            )}
            <Button
              fontSize="lg"
              variant="plain"
              fontWeight={selectedGenre?.id === genre.id ? "bold" : "normal"}
              onClick={() => onSelectGenre(genre)}
            >
              {genre.name}
            </Button>
          </HStack>
        </List.Item>
      ))}
    </List.Root>
  );
}

export default GenreList;
