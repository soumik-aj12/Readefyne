import { Pressable, View } from 'react-native';
import MaterialIcon from '@react-native-vector-icons/material-design-icons';

import { Card } from '@/components/primitives/Card';
import { Text } from '@/components/primitives/Text';
import { useTheme } from '@/theme/ThemeProvider';

import type { ChapterRowProps } from './ChapterRow.types';
import { styles } from './ChapterRow.styles';

export function ChapterRow({
  chapter,
  onPress,
}: ChapterRowProps) {
  const { theme } = useTheme();

  return (
    <Card
      variant="filled"
      padding="none"
      style={styles.container}>
      <Pressable
        onPress={() => onPress?.(chapter)}
        accessibilityRole="button"
        accessibilityLabel={`Chapter ${chapter.number}`}>
        <View style={styles.content}>
          <View style={styles.info}>
            <Text
              variant="titleMedium"
              style={styles.title}>
              {chapter.title ?? `Chapter ${chapter.number}`}
            </Text>

            <Text
              variant="bodySmall"
              style={styles.number}>
              Chapter {chapter.number}
            </Text>
          </View>

          <MaterialIcon
            name="chevron-right"
            size={24}
            color={theme.colors.textSecondary}
            style={styles.icon}
          />
        </View>
      </Pressable>
    </Card>
  );
}