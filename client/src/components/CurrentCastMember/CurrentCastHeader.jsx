import { Avatar, Box, Button, Heading, Text } from "@chakra-ui/react";
import { formatBirthday } from "../../utils/castUtil";

function CurrentCastHeader({ member, subtle = "fg.muted" }) {
  return (
    <>
      <Avatar.Root size="lg">
        <Avatar.Fallback name={member?.name || "Unknown"} />
        {member?.image?.medium ? <Avatar.Image src={member.image.medium} /> : null}
      </Avatar.Root>
      <Box>
        <Heading size="sm" lineHeight="1.2">
          {member?.name ?? "Unknown"}
        </Heading>
        <Text color={subtle} fontSize="sm">ID: {member?.id ?? "-"}</Text>
        <Text color={subtle} fontSize="sm">Gender: {member?.gender ?? "-"}</Text>
        <Text color={subtle} fontSize="sm">Birthday Date: {formatBirthday(member?.birthday)}</Text>
      </Box>
    </>
  );
}

function DeleteButton({ onDelete, isDeleting }) {
  return (
    <Button variant="outline" colorPalette="red" onClick={onDelete} isDisabled={isDeleting}>
      {isDeleting ? "מסיר" : " Cacheהסר מה־"}
    </Button>
  );
}

CurrentCastHeader.DeleteButton = DeleteButton;
export default CurrentCastHeader;
