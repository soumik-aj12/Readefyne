import { mockContentProvider } from '@/infrastructure/content/providers/MockContentProvider';
import { ContentMangaRepository } from '@/infrastructure/content/repositories/ContentMangaRepository';
import { ContentProviderRegistry } from '../../registry/ContentProviderRegistry';

describe('ContentMangaRepository - Mock Provider', () => {
  const registry = new ContentProviderRegistry();

  const repository = new ContentMangaRepository(registry);

  beforeAll(() => {
    registry.register(mockContentProvider, {
      enabled: true,
      isDefault: true,
    });
  });

  it('returns Naruto and Solo Leveling in mock search', async () => {
    const result = await repository.search({
      query: '',
      page: 1,
      pageSize: 20,
    });

    const titles = result.items.map(item => item.title);

    expect(titles).toContain('Naruto');
    expect(titles).toContain('Solo Leveling');
  });

  it('preserves existing mock manga IDs', async () => {
    const result = await repository.search({
      query: '',
      page: 1,
      pageSize: 20,
    });

    const ids = result.items.map(item => item.id);

    expect(ids).toContain('naruto');
    expect(ids).toContain('solo-leveling');

    expect(ids).not.toContain('mock:naruto');
    expect(ids).not.toContain('mock:solo-leveling');
  });

  it('preserves existing mock chapter IDs', async () => {
    const manga = {
      id: 'naruto',
      providerMangaId: 'naruto',
      sourceId: 'mock',
      title: 'Naruto',
      cover: '',
      genres: [],
      status: 'ongoing' as const,
      type: 'manga' as const,
    };

    const firstChapter = await repository.getChapters(manga, {
      page: 1,
      pageSize: 5,
    });

    const firstItem = firstChapter.items[0];

    expect(firstItem).toBeDefined();
    expect(firstItem?.id).toBe('naruto-1');
  });
});
