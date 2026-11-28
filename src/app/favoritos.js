import { router } from 'expo-router';
import { FlatList, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Loading from '../components/Loading';
import Message from '../components/Message';
import PersonCard from '../components/PersonCard';
import { useWanted } from '../context/WantedContext';

export default function FavoritesScreen() {
  const { favorites, favoritesReady } = useWanted();
  const insets = useSafeAreaInsets();

  if (!favoritesReady) return <Loading />;

  if (favorites.length === 0) {
    return (
      <Message
        text="Você ainda não salvou nenhum favorito. Toque na estrela de um card para salvar."
        buttonLabel="Ver a lista"
        onPress={() => router.dismissTo('/')}
      />
    );
  }

  return (
    <FlatList
      data={favorites}
      keyExtractor={(item) => item.uid}
      renderItem={({ item }) => <PersonCard person={item} />}
      contentContainerStyle={[styles.list, { paddingBottom: 16 + insets.bottom }]}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16 },
});
