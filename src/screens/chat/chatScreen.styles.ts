import {StyleSheet} from 'react-native';

export const chatScreenStyles = StyleSheet.create({
  flex: {flex: 1},
  container: {
    flex: 1,
    backgroundColor: '#110B1A',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#241A36',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#181125',
  },
  headerTitle: {
    color: '#F4EEFF',
    fontSize: 16,
    fontWeight: '700',
  },
  headerSubtitle: {
    color: '#B2A7C3',
    marginTop: 2,
    fontSize: 12,
  },
  endChatBtn: {
    backgroundColor: '#A74BFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },
  endChatText: {
    color: '#F7F3FF',
    fontWeight: '600',
  },
  listContent: {
    padding: 14,
    gap: 10,
  },
});
