
import { useEffect, useState, type ReactNode } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { initializeDatabase } from './migrations';
import { useTheme } from '@/theme/ThemeProvider';
import { Text } from '@/components/primitives/Text';

interface DatabaseInitializerProps {
  children: ReactNode;
}

export function DatabaseInitializer({
  children,
}: DatabaseInitializerProps) {
  const { theme } = useTheme();

  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;

    async function initialize() {
      try {
        await initializeDatabase();

        if (mounted) {
          setIsReady(true);
        }
      } catch (err) {
        console.error('Database initialization failed:', err);

        if (mounted) {
          setError(
            err instanceof Error
              ? err
              : new Error('Database initialization failed'),
          );
        }
      }
    }

    initialize();

    return () => {
      mounted = false;
    };
  }, []);

  if (error) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          padding: 24,
          backgroundColor: theme.colors.background,
        }}
      >
        <Text variant="headlineSmall">
          Database initialization failed
        </Text>

        <Text
          variant="bodyMedium"
          style={{
            marginTop: 12,
            color: theme.colors.textSecondary,
            textAlign: 'center',
          }}
        >
          {error.message}
        </Text>
      </View>
    );
  }

  if (!isReady) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: theme.colors.background,
        }}
      >
        <ActivityIndicator size="large" color={theme.colors.primary} />

        <Text variant="bodyMedium" style={{ marginTop: 12 }}>
          Preparing your library...
        </Text>
      </View>
    );
  }

  return <>{children}</>;
}
