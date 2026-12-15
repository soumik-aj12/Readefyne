import 'react-native-gesture-handler';

import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from '@/theme/ThemeProvider';
import { AppNavigator } from '@/navigation/AppNavigator';
import { DatabaseInitializer } from '@/infrastructure/database/DatabaseInitializer';
import { initializeContentProviders } from '@/infrastructure/content/contentProviderBootstrap';

export default function App() {
  initializeContentProviders();

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <DatabaseInitializer>
          <AppNavigator />
        </DatabaseInitializer>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}