import { Button, ButtonGroup, Field, HStack, Spacer, Text, Textarea } from "@chakra-ui/react";
import { MAX_COMMENT_LEN, sanitizeCommentTyping } from "../../utils/castUtil";

export default function CurrentCastEditor({ comment, setComment, isDirty, isSaving, onSave, onReset, subtle = "fg.muted" }) {
  
  return (
    <>
      <Field.Root dir="rtl">
        <Field.Label>הערה</Field.Label>
        <Textarea
          placeholder="רשמו כאן את ההערה שלכם..."
          value={comment}
          onChange={(e) => setComment(sanitizeCommentTyping(e.target.value))}
          minH="120px"
          resize="vertical"
          size="md"
          variant="subtle"
        />
        <HStack justify="space-between" mt="2">
          <Field.HelperText color={subtle}>אפשר לערוך ולשמור בכל רגע</Field.HelperText>
          <Text fontSize="xs" color={subtle}>
            {comment.length}/{MAX_COMMENT_LEN}
          </Text>
        </HStack>
      </Field.Root>

      <HStack>
        <Spacer />
        <ButtonGroup>
          <Button onClick={onReset} variant="ghost" isDisabled={!isDirty}>
            אפס
          </Button>
          <Button onClick={onSave} colorPalette="blue" isDisabled={isSaving}>
            {isSaving ? "שומר..." : "שמור הערה"}
          </Button>
        </ButtonGroup>
      </HStack>
    </>
  );
}
