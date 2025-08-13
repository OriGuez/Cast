import React from "react";
import { Avatar, Badge, Box, Button, HStack, Text } from "@chakra-ui/react";

function CastListItemBase({ item, selected, onSelect }) {
  return (
    <Button
      onClick={() => onSelect?.(item.id)}
      justifyContent="space-between"
      w="full"
      variant={selected ? "surface" : "ghost"}
      px="3"
      py="3"
      borderRadius="lg"
      transition="all 160ms ease"
      _hover={{ transform: "translateY(-1px)", bg: selected ? "bg.emphasized" : "bg.subtle" }}
      borderWidth={selected ? "1px" : "0px"}
      textAlign="right"
      aria-selected={selected}
    >
      <HStack gap="3" minW={0}>
        <Avatar.Root size="sm">
          <Avatar.Fallback name={item.name} />
          {item.image ? <Avatar.Image src={item.image} /> : null}
        </Avatar.Root>
        <Box minW={0}>
          <Text fontWeight="medium" noOfLines={1}>{item.name}</Text>
          <Text color="fg.muted" fontSize="xs" noOfLines={1}>מזהה: {item.id}</Text>
        </Box>
      </HStack>

      <HStack gap="2" flexShrink={0}>
        {item.hasComment && <Badge colorPalette="green">יש הערה</Badge>}
        {item.gender && <Badge variant="outline">{item.gender}</Badge>}
      </HStack>
    </Button>
  );
}

// don't render if nothing has been changed
const propsEqual = (prev, next) =>
  prev.selected === next.selected &&
  prev.item.id === next.item.id &&
  prev.item.name === next.item.name &&
  prev.item.image === next.item.image &&
  prev.item.hasComment === next.item.hasComment &&
  prev.item.gender === next.item.gender;

const CastListItem = React.memo(CastListItemBase, propsEqual);
export default CastListItem;
