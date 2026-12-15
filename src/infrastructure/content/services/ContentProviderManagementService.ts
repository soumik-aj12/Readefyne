import type { ContentProvider } from '@/domain/manga/content-provider.types';
import { contentProviderRegistry, ContentProviderRegistry, RegisteredProvider } from '../registry/ContentProviderRegistry';

export class ContentProviderManagementService {
  constructor(
    private readonly registry: ContentProviderRegistry =
      contentProviderRegistry,
  ) {}

  getAll(): RegisteredProvider[] {
    return this.registry.getAllWithStatus();
  }

  getEnabled(): ContentProvider[] {
    return this.registry.getEnabled();
  }

  getDefault(): ContentProvider | null {
    return this.registry.getDefault();
  }

  setEnabled(providerId: string, enabled: boolean): void {
    this.registry.setEnabled(providerId, enabled);
  }

  setDefault(providerId: string): void {
    this.registry.setDefault(providerId);
  }
}

export const contentProviderManagementService =
  new ContentProviderManagementService();