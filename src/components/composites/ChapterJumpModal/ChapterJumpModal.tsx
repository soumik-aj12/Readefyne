import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  TextInput,
  View,
} from 'react-native';

import { Button } from '@/components/primitives/Button';
import { Text } from '@/components/primitives/Text';
import { useTheme } from '@/theme/ThemeProvider';

import type { ChapterJumpModalProps } from './ChapterJumpModal.types';
import { styles } from './ChapterJumpModal.styles';

export function ChapterJumpModal({
  visible,
  chapterCount,
  value,
  onChangeText,
  onCancel,
  onConfirm,
}: ChapterJumpModalProps) {
  const { theme } = useTheme();

  const [touched, setTouched] = useState(false);

  const chapterNumber = Number(value);

  const isValid =
    Number.isInteger(chapterNumber) &&
    chapterNumber >= 1 &&
    chapterNumber <= chapterCount;

  const showValidation =
    touched && value.length > 0 && !isValid;

  const handleConfirm = () => {
    setTouched(true);

    if (!isValid) {
      return;
    }

    onConfirm();
  };

  const handleCancel = () => {
    setTouched(false);
    onCancel();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={handleCancel}>
      <KeyboardAvoidingView
        style={styles.backdrop}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : undefined
        }>
        <Pressable
          style={styles.backdrop}
          onPress={handleCancel}>
          <Pressable
            style={[
              styles.sheet,
              {
                backgroundColor: theme.colors.surface,
              },
            ]}
            onPress={(event) => event.stopPropagation()}>
            <View
              style={[
                styles.handle,
                {
                  backgroundColor:
                    theme.colors.textSecondary,
                },
              ]}
            />

            <Text
              variant="headlineSmall"
              style={styles.title}>
              Jump to Chapter
            </Text>

            <Text
              variant="bodyMedium"
              style={styles.subtitle}>
              Enter a chapter number from 1 to {chapterCount}.
            </Text>

            <TextInput
              value={value}
              onChangeText={onChangeText}
              placeholder="Chapter number"
              placeholderTextColor={theme.colors.textSecondary}
              keyboardType="number-pad"
              returnKeyType="done"
              maxLength={6}
              autoFocus
              style={[
                styles.input,
                {
                  backgroundColor:
                    theme.colors.surfaceVariant,
                  color: theme.colors.text,
                },
              ]}
              accessibilityLabel="Chapter number"
              onSubmitEditing={handleConfirm}
            />

            {showValidation && (
              <Text
                variant="bodySmall"
                style={[
                  styles.validation,
                  {
                    color: theme.colors.error,
                  },
                ]}>
                Enter a chapter between 1 and {chapterCount}.
              </Text>
            )}

            <View style={styles.actions}>
              <View style={styles.cancelButton}>
                <Button
                  variant="outlined"
                  size="md"
                  onPress={handleCancel}>
                  Cancel
                </Button>
              </View>

              <View style={styles.confirmButton}>
                <Button
                  variant="filled"
                  size="md"
                  onPress={handleConfirm}>
                  Go to Chapter
                </Button>
              </View>
            </View>
          </Pressable>
        </Pressable>
      </KeyboardAvoidingView>
    </Modal>
  );
}