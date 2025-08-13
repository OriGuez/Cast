import { Badge, HStack, Text } from "@chakra-ui/react";

export default function CastListHeader({ count }) {
  return (
    <HStack justify="space-between">
      <Text fontWeight="semibold">רשימת שחקנים</Text>
      <Badge variant="subtle">{count}</Badge>
    </HStack>
  );
}
