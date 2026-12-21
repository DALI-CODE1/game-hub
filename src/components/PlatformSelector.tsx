import { Button, Heading, List, Spinner, Text } from "@chakra-ui/react";
import useData from "@/hooks/useData";
import type { Platform } from "@/hooks/useGames";

interface Props {
  selectedPlatform: Platform | null;
  onSelectPlatform: (platform: Platform | null) => void;
}

function PlatformSelector({ selectedPlatform, onSelectPlatform }: Props) {
  const { data: platforms, error, isLoading } =
    useData<Platform>("/platforms/lists/parents");

  return (
    <>
      <Heading size="md" marginY={3}>
        Platforms
      </Heading>
      {isLoading && <Spinner />}
      {error && <Text>{error}</Text>}
      {!isLoading && !error && (
        <List.Root>
          <List.Item paddingY="5px">
            <Button
              fontSize="lg"
              variant="plain"
              fontWeight={selectedPlatform ? "normal" : "bold"}
              onClick={() => onSelectPlatform(null)}
            >
              All platforms
            </Button>
          </List.Item>
          {platforms.map((platform) => (
            <List.Item key={platform.id} paddingY="5px">
              <Button
                fontSize="lg"
                variant="plain"
                fontWeight={
                  selectedPlatform?.id === platform.id ? "bold" : "normal"
                }
                onClick={() => onSelectPlatform(platform)}
              >
                {platform.name}
              </Button>
            </List.Item>
          ))}
        </List.Root>
      )}
    </>
  );
}

export default PlatformSelector;
