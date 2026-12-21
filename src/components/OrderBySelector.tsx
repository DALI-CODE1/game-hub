import { NativeSelect } from "@chakra-ui/react";
import type { GameOrdering } from "@/hooks/useGames";

const orderings: { label: string; value: GameOrdering }[] = [
  { label: "Order by: Relevance", value: "" },
  { label: "Order by: Date added", value: "-added" },
  { label: "Order by: Name", value: "name" },
  { label: "Order by: Release date", value: "-released" },
  { label: "Order by: Rating", value: "-rating" },
  { label: "Order by: Metacritic", value: "-metacritic" },
];

interface Props {
  ordering: GameOrdering;
  onChange: (ordering: GameOrdering) => void;
}

function OrderBySelector({ ordering, onChange }: Props) {
  return (
    <NativeSelect.Root size="lg" width="360px">
      <NativeSelect.Field
        value={ordering}
        onChange={(event) => {
          const option = orderings.find(
            (item) => item.value === event.target.value,
          );
          onChange(option?.value ?? "");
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
        {orderings.map((option) => (
          <option key={option.label} value={option.value}>
            {option.label}
          </option>
        ))}
      </NativeSelect.Field>
      <NativeSelect.Indicator />
    </NativeSelect.Root>
  );
}

export default OrderBySelector;
