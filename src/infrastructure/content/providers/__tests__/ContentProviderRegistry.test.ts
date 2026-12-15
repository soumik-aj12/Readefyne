import type { ContentProvider } from '@/domain/manga/content-provider.types';
import { ContentProviderRegistry } from '../../registry/ContentProviderRegistry';
import { mockContentProvider } from '../MockContentProvider';

describe('ContentProviderRegistry', () => {
  let registry: ContentProviderRegistry;

  const secondaryProvider: ContentProvider = {
    ...mockContentProvider,
    id: 'secondary',
    name: 'Secondary Provider',
  };

  beforeEach(() => {
    registry = new ContentProviderRegistry();
  });

  it('registers a provider as the enabled default', () => {
    registry.register(mockContentProvider, {
      enabled: true,
      isDefault: true,
    });

    expect(registry.getDefault()?.id).toBe('mock');
    expect(registry.isEnabled('mock')).toBe(true);

    expect(registry.getAllWithStatus()).toEqual([
      {
        provider: mockContentProvider,
        enabled: true,
        isDefault: true,
      },
    ]);
  });

  it('allows a non-default provider to be disabled', () => {
    registry.register(mockContentProvider, { isDefault: true });
    registry.register(secondaryProvider);

    registry.setEnabled('secondary', false);

    expect(registry.isEnabled('secondary')).toBe(false);
    expect(registry.getEnabled().map(provider => provider.id))
      .toEqual(['mock']);
  });

  it('does not allow the default provider to be disabled', () => {
    registry.register(mockContentProvider, { isDefault: true });

    expect(() => registry.setEnabled('mock', false))
      .toThrow('Cannot disable the default provider. Select another default first.');

    expect(registry.isEnabled('mock')).toBe(true);
  });

  it('allows changing the default to another enabled provider', () => {
    registry.register(mockContentProvider, { isDefault: true });
    registry.register(secondaryProvider);

    registry.setDefault('secondary');

    expect(registry.getDefault()?.id).toBe('secondary');

    const statuses = registry.getAllWithStatus();

    expect(statuses.find(item => item.provider.id === 'mock')?.isDefault)
      .toBe(false);

    expect(statuses.find(item => item.provider.id === 'secondary')?.isDefault)
      .toBe(true);
  });

  it('does not allow a disabled provider to become the default', () => {
    registry.register(mockContentProvider, { isDefault: true });
    registry.register(secondaryProvider, { enabled: false });

    expect(() => registry.setDefault('secondary'))
      .toThrow('Cannot set a disabled provider as default.');

    expect(registry.getDefault()?.id).toBe('mock');
  });

  it('does not allow registering a disabled provider as default', () => {
    expect(() =>
      registry.register(secondaryProvider, {
        enabled: false,
        isDefault: true,
      }),
    ).toThrow('The default provider must be enabled.');

    expect(registry.getById('secondary')).toBeNull();
  });

  it('does not allow duplicate provider registration', () => {
    registry.register(mockContentProvider);

    expect(() => registry.register(mockContentProvider))
      .toThrow('Provider "mock" is already registered.');
  });
});