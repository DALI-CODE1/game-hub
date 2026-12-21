import { NativeSelect, Spinner, Text } from "@chakra-ui/react";
import useData from "@/hooks/useData";
import type { Platform } from "@/hooks/useGames";

interface Props {
  selectedPlatform: Platform | null;
  onSelectPlatform: (platform: Platform | null) => void;
}

function PlatformSelector({ selectedPlatform, onSelectPlatform }: Props) {
  const { data: platforms, error, isLoading } =
    useData<Platform>("/platforms/lists/parents");

  if (isLoading) return <Spinner />;
  if (error) return <Text>{error}</Text>;

  return (
    <NativeSelect.Root size="lg" width="260px">
      <NativeSelect.Field
        value={selectedPlatform?.id ?? ""}
        onChange={(event) => {
          const platform = platforms.find(
            (item) => item.id === Number(event.target.value),
          );
          onSelectPlatform(platform ?? null);
        }}
        fontSize="xl"
        fontWeight="semibold"
        height="60px"
        bg="gray.800"
        color="white"
        borderColor="transparent"
        borderRadius="xl"
        paddingX={5}
        cursor="pointer"
      >
        <option value="">Platforms</option>
        {platforms.map((platform) => (
          <option key={platform.id} value={platform.id}>
            {platform.name}
          </option>
        ))}
      </NativeSelect.Field>
      <NativeSelect.Indicator />
    </NativeSelect.Root>
  );
}

export default PlatformSelector;
