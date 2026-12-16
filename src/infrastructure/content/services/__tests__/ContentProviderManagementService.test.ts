
import type { ContentProvider } from '@/domain/manga/content-provider.types';
import { ContentProviderManagementService } from '../ContentProviderManagementService';
import { ContentProviderRegistry } from '../../registry/ContentProviderRegistry';

const createMockProvider = (id: string, name: string): ContentProvider => ({
  id,
  name,
  searchManga: jest.fn(),
  getMangaDetails: jest.fn(),
  getChapters: jest.fn(),
  getChapterPages: jest.fn(),
});

describe('ContentProviderManagementService', () => {
  let registry: ContentProviderRegistry;
  let service: ContentProviderManagementService;

  let mockProvider: ContentProvider;
  let secondProvider: ContentProvider;

  beforeEach(() => {
    registry = new ContentProviderRegistry();
    service = new ContentProviderManagementService(registry);

    mockProvider = createMockProvider('mock', 'Mock Provider');
    secondProvider = createMockProvider('test-provider', 'Test Provider');

    registry.register(mockProvider, {
      enabled: true,
      isDefault: true,
    });

    registry.register(secondProvider, {
      enabled: true,
    });
  });

  describe('getAll', () => {
    it('should return all registered providers with their status', () => {
      const providers = service.getAll();

      expect(providers).toHaveLength(2);

      expect(providers).toEqual([
        {
          provider: mockProvider,
          enabled: true,
          isDefault: true,
        },
        {
          provider: secondProvider,
          enabled: true,
          isDefault: false,
        },
      ]);
    });
  });

  describe('getEnabled', () => {
    it('should return only enabled providers', () => {
      service.setEnabled('test-provider', false);

      const providers = service.getEnabled();

      expect(providers).toEqual([mockProvider]);
      expect(providers).not.toContain(secondProvider);
    });
  });

  describe('getDefault', () => {
    it('should return the default provider', () => {
      expect(service.getDefault()).toBe(mockProvider);
    });

    it('should return null when no default provider is registered', () => {
      const emptyRegistry = new ContentProviderRegistry();
      const emptyService = new ContentProviderManagementService(emptyRegistry);

      expect(emptyService.getDefault()).toBeNull();
    });
  });

  describe('setEnabled', () => {
    it('should enable a disabled provider', () => {
      service.setEnabled('test-provider', false);

      expect(registry.isEnabled('test-provider')).toBe(false);

      service.setEnabled('test-provider', true);

      expect(registry.isEnabled('test-provider')).toBe(true);
    });

    it('should not allow disabling the default provider', () => {
      expect(() => {
        service.setEnabled('mock', false);
      }).toThrow('Cannot disable the default provider. Select another default first.');
    });
  });

  describe('setDefault', () => {
    it('should change the default provider', () => {
      service.setDefault('test-provider');

      expect(service.getDefault()).toBe(secondProvider);

      const providers = service.getAll();

      expect(providers[0]?.isDefault).toBe(false);
      expect(providers[1]?.isDefault).toBe(true);
    });

    it('should not allow setting a disabled provider as default', () => {
      service.setEnabled('test-provider', false);

      expect(() => {
        service.setDefault('test-provider');
      }).toThrow('Cannot set a disabled provider as default.');
    });
  });
});
