import { FlatList, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Loading from '../components/Loading';
import Message from '../components/Message';
import PersonCard from '../components/PersonCard';
import { useWanted } from '../context/WantedContext';

export default function HomeScreen() {
  const { items, loading, error, loadItems } = useWanted();
  const insets = useSafeAreaInsets();

  if (loading) return <Loading />;
  if (error) return <Message text={error} buttonLabel="Tentar novamente" onPress={loadItems} />;

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.uid}
      renderItem={({ item }) => <PersonCard person={item} />}
      contentContainerStyle={[styles.list, { paddingBottom: 16 + insets.bottom }]}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16 },
});
