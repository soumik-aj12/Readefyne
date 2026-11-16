export type RootStackParamList = {
  MainTabs: undefined;
  MangaDetails: {
    mangaId: string;
  };
  Reader: {
    mangaId: string;
    chapterId: string;
  };
};

export type RootTabParamList = {
  Home: undefined;
  Explore: undefined;
  Library: undefined;
  Downloads: undefined;
  Settings: undefined;
};