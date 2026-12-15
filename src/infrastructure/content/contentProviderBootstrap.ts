import { mockContentProvider } from './providers/MockContentProvider';
import { contentProviderRegistry } from './registry/ContentProviderRegistry';

let initialized = false;

export function initializeContentProviders(): void {
  if (initialized) {
    return;
  }

  contentProviderRegistry.register(mockContentProvider, {
    enabled: true,
    isDefault: true,
  });

  initialized = true;
}