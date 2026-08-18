import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ThemeProvider } from '@/theme/ThemeProvider';
import { Screen } from '@components/common/Screen/Screen';
import { Button } from '@components/primitives/Button';
import { Text } from '@components/primitives/Text';
import { Card } from '@/components/primitives/Card';

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <Screen>
          <Text variant="displayLarge">Readefyne</Text>

          <Card>
            <Text variant="titleLarge">Solo Leveling</Text>

            <Text color="secondary">Continue from Chapter 182</Text>
          </Card>

          <Card variant="outlined">
            <Text variant="titleLarge">One Piece</Text>
          </Card>

          <Card variant="elevated" padding="lg">
            <Text variant="titleLarge">Berserk</Text>

            <Button>Read Now</Button>
          </Card>

          <Card pressable onPress={() => {}}>
            <Text variant="titleLarge">Press Me</Text>
          </Card>
        </Screen>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
