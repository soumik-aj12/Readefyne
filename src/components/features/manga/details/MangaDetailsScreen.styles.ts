import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  listContent: {
    paddingBottom: 32,
  },

  stateContainer: {
    flex: 1,
  },

  stateHeader: {
    height: 72,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },

  stateContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },

  stateTitle: {
    marginTop: 16,
    textAlign: 'center',
  },

  stateText: {
    marginTop: 8,
    textAlign: 'center',
    opacity: 0.7,
  },

  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});