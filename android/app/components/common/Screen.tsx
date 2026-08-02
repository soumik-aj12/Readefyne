import { PropsWithChildren } from 'react';
import { View } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '@/providers/ThemeProvider';
import { spacing } from '@/theme';

export function Screen({ children }: PropsWithChildren) {
  const { theme } = useTheme();

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: theme.colors.background,
      }}>
      <View
        style={{
          flex: 1,
          paddingHorizontal: spacing.md,
        }}>
        {children}
      </View>
    </SafeAreaView>
  );
}