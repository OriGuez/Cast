import { Card, Stack, Icon, Heading, Text } from "@chakra-ui/react";
import { HiOutlineUser } from "react-icons/hi2";

export default function CurrentCastEmpty({ cardBg = "bg.panel", subtle = "fg.muted" }) {
  return (
    <Card.Root bg={cardBg} p="6" borderWidth="1px" borderStyle="dashed" rounded="2xl">
      <Stack align="center" gap="3" textAlign="center">
        <Icon as={HiOutlineUser} boxSize="8" color={subtle} />
        <Heading size="sm">בחר/י שחקן מהרשימה</Heading>
        <Text color={subtle} fontSize="sm">
          לאחר הבחירה יופיע כאן כרטיס הפרופיל עם אפשרות להוסיף הערה
        </Text>
      </Stack>
    </Card.Root>
  );
}
