import { Text } from '@app/components/Text';
import { ThemeProvider } from 'android/app/providers/ThemeProvider';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';


function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <ThemeProvider><Text variant="display">Hello InkShelf</Text></ThemeProvider>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;