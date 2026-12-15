import type { ContentProvider } from '@/domain/manga/content-provider.types';

interface ProviderEntry {
  provider: ContentProvider;
  enabled: boolean;
}

export interface RegisteredProvider {
  provider: ContentProvider;
  enabled: boolean;
  isDefault: boolean;
}

export class ContentProviderRegistry {
  private providers = new Map<string, ProviderEntry>();

  private defaultProviderId: string | null = null;

  register(
    provider: ContentProvider,
    options?: { enabled?: boolean; isDefault?: boolean },
  ): void {
    if (this.providers.has(provider.id)) {
      throw new Error(`Provider "${provider.id}" is already registered.`);
    }

    const enabled = options?.enabled ?? true;

    this.providers.set(provider.id, {
      provider,
      enabled,
    });

    if (options?.isDefault) {
      if (!enabled) {
        this.providers.delete(provider.id);
        throw new Error('The default provider must be enabled.');
      }

      this.defaultProviderId = provider.id;
    }
  }

  getById(providerId: string): ContentProvider | null {
    return this.providers.get(providerId)?.provider ?? null;
  }

  getAll(): ContentProvider[] {
    return Array.from(this.providers.values()).map(entry => entry.provider);
  }

  getEnabled(): ContentProvider[] {
    return Array.from(this.providers.values())
      .filter(entry => entry.enabled)
      .map(entry => entry.provider);
  }

  getAllWithStatus(): RegisteredProvider[] {
    return Array.from(this.providers.entries()).map(([providerId, entry]) => ({
      provider: entry.provider,
      enabled: entry.enabled,
      isDefault: providerId === this.defaultProviderId,
    }));
  }

  isEnabled(providerId: string): boolean {
    return this.providers.get(providerId)?.enabled ?? false;
  }

  setEnabled(providerId: string, enabled: boolean): void {
    const entry = this.providers.get(providerId);

    if (!entry) {
      throw new Error(`Provider "${providerId}" is not registered.`);
    }

    if (!enabled && this.defaultProviderId === providerId) {
      throw new Error(
        'Cannot disable the default provider. Select another default first.',
      );
    }

    entry.enabled = enabled;
  }

  setDefault(providerId: string): void {
    const entry = this.providers.get(providerId);

    if (!entry) {
      throw new Error(`Provider "${providerId}" is not registered.`);
    }

    if (!entry.enabled) {
      throw new Error('Cannot set a disabled provider as default.');
    }

    this.defaultProviderId = providerId;
  }

  getDefault(): ContentProvider | null {
    if (!this.defaultProviderId) {
      return null;
    }

    return this.getById(this.defaultProviderId);
  }
}

export const contentProviderRegistry = new ContentProviderRegistry();
