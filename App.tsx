import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ThemeProvider } from '@/theme/ThemeProvider';
import { Screen } from '@components/common/Screen/Screen';
import { Text } from '@components/primitives/Text';
import { MangaCard } from '@/composites/MangaCard/MangaCard';

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <Screen>
          <Text variant="displayLarge">Continue Reading</Text>
          <MangaCard
            title="Solo Leveling"
            cover="https://i.imgur.com/tGbaZCY.jpeg"
            chapter="182"
            rating={4.9}
            progress={0.76}
            onPress={() => {}}
          />
        </Screen>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
