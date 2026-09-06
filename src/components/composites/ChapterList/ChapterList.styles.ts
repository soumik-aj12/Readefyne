import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  list: {
    paddingBottom: 24,
  },

  chapter: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
  },

  chapterContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  chapterInfo: {
    flex: 1,
  },

  chapterTitle: {
    marginBottom: 4,
  },

  chapterNumber: {
    opacity: 0.65,
  },

  chapterActions: {
    marginLeft: 12,
  },
});