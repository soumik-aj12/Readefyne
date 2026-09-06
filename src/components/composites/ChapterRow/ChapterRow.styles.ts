import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
    borderRadius: 12,
    overflow: 'hidden',
  },

  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },

  info: {
    flex: 1,
  },

  title: {
    marginBottom: 4,
  },

  number: {
    opacity: 0.65,
  },

  icon: {
    marginLeft: 12,
  },
});