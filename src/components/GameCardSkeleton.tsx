import { Card, Skeleton, Stack } from "@chakra-ui/react";

const GameCardSkeleton = () => {
  return (
    <Card.Root width="300px" borderRadius={10} overflow="hidden">
      <Skeleton height="200px" />
      <Card.Body>
        <Stack gap={2}>
          <Skeleton height="20px" />
          <Skeleton height="20px" width="80%" />
        </Stack>
      </Card.Body>
    </Card.Root>
  );
};

export default GameCardSkeleton;
