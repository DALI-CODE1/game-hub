import { HStack, Image, List, Text } from "@chakra-ui/react";
import useData, { Genre } from "@/hooks/useData";
import getCroppedImageUrl from "@/services/image-url";

function GenreList() {
  const { data: genres, error, isLoading } = useData<Genre>("/genres");

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <List.Root>
      {genres.map((genre) => (
        <List.Item key={genre.id} paddingY='5px'>
          <HStack>
            <Image
              boxSize="32px"
              borderRadius={8}
              src={getCroppedImageUrl(genre.image_background)}
              alt={genre.name}
            />
            <Text>{genre.name}</Text>
          </HStack>
        </List.Item>
      ))}
    </List.Root>
  );
}

export default GenreList;
