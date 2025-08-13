import { Card, HStack, Skeleton, Stack } from "@chakra-ui/react";

export default function CastListSkeleton({ rows = 6 }) {
  return (
    <Card.Root p="4" rounded="2xl" borderWidth="1px" bg="bg.panel" dir="rtl">
      <Stack gap="2">
        {Array.from({ length: rows }).map((_, i) => (
          <HStack key={i} gap="3" p="2">
            <Skeleton rounded="full" boxSize="8" />
            <Stack flex="1">
              <Skeleton h="3" w="60%" />
              <Skeleton h="3" w="40%" />
            </Stack>
          </HStack>
        ))}
      </Stack>
    </Card.Root>
  );
}
