import { useContext, useEffect, useMemo, useState } from "react";
import { CastContext } from "../../context/AppContext";
import { Box, Card, HStack, Separator, Spacer, Stack } from "@chakra-ui/react";
import { motion, AnimatePresence } from "framer-motion";
import CurrentCastEmpty from "./CurrentCastEmpty";
import CurrentCastHeader from "./CurrentCastHeader";
import CurrentCastEditor from "./CurrentCastEditor";
import {sanitizeCommentForSave } from "../../utils/castUtil";

const MotionBox = motion(Box);
const cardBg = "bg.panel";
const subtle = "fg.muted";

export default function CurrentCastMember() {
  const { currentCastMember, updateComment, removeMemberFromCache } = useContext(CastContext);
  const [comment, setComment] = useState(currentCastMember?.comment || "");
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // sync local comment when switching member
  useEffect(() => {
    setComment(currentCastMember?.comment || "");
  }, [currentCastMember]);

  const isDirty = useMemo(
    () => comment !== (currentCastMember?.comment || ""),
    [comment, currentCastMember]
  );


  const onSave = async () => {
    try {
      setIsSaving(true);
      const trimmed = sanitizeCommentForSave(comment);
      await updateComment(currentCastMember.id, trimmed);
      setComment(trimmed);
    } finally {
      setIsSaving(false);
    }
  };

  const onReset = () => setComment(currentCastMember?.comment || "");

  const onDelete = async () => {
    try {
      setIsDeleting(true);
      await removeMemberFromCache(currentCastMember.id);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Box position="relative" minH="360px" overflow="hidden">
      <AnimatePresence mode="wait">
        {!currentCastMember ? (
          <MotionBox
            key="empty"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <CurrentCastEmpty cardBg={cardBg} subtle={subtle} />
          </MotionBox>
        ) : (
          <MotionBox
            key={currentCastMember.id}
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -30 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
          >
            <Card.Root bg={cardBg} p="6" rounded="2xl" borderWidth="1px" shadow="sm">
              <Stack gap="5">
                <HStack gap="4">
                  <CurrentCastHeader member={currentCastMember} subtle={subtle} />
                  <Spacer />
                  <CurrentCastHeader.DeleteButton onDelete={onDelete} isDeleting={isDeleting} />
                </HStack>

                <Separator />

                <CurrentCastEditor
                  comment={comment}
                  setComment={setComment}
                  isDirty={isDirty}
                  isSaving={isSaving}
                  onSave={onSave}
                  onReset={onReset}
                  subtle={subtle}
                />
              </Stack>
            </Card.Root>
          </MotionBox>
        )}
      </AnimatePresence>
    </Box>
  );
}
