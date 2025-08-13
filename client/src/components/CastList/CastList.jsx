import { useContext, useMemo } from "react";
import { CastContext } from "../../context/AppContext";
import { Card, Separator, Stack } from "@chakra-ui/react";
import CastListSkeleton from "./CastListSkeleton";
import CastListHeader from "./CastListHeader";
import CastListItem from "./CastListItem";
import { normalizeCast } from "../../utils/castUtil";

export default function CastList() {
  const { cast, setSelectedId, selectedId } = useContext(CastContext);
  
  const items = useMemo(() => (cast ? normalizeCast(cast) : []), [cast]);

  if (!cast) return <CastListSkeleton rows={6} />;


  return (
    <Card.Root p="4" rounded="2xl" borderWidth="1px" bg="bg.panel" dir="rtl">
      <Stack gap="3">
        <CastListHeader count={items.length} />
        <Separator />
        <Stack gap="2" maxH="30vh" overflowY="auto" pe="1">
          {items.map((item) => (
            <CastListItem
              key={item.id}
              item={item}
              selected={selectedId ? String(selectedId) === item.id : false}
              onSelect={setSelectedId}
            />
          ))}
        </Stack>
      </Stack>
    </Card.Root>
  );
}
