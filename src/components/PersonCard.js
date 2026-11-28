import { router } from 'expo-router';
import { StyleSheet } from 'react-native';
import { Card, IconButton, Text } from 'react-native-paper';

import { useWanted } from '../context/WantedContext';

export default function PersonCard({ person }) {
  const { isFavorite, toggleFavorite, favoritesReady } = useWanted();
  const favorite = isFavorite(person.uid);
  const photo = person.images?.[0]?.large ?? person.images?.[0]?.thumb;

  return (
    <Card
      style={styles.card}
      onPress={() => router.push({ pathname: '/detalhes/[uid]', params: { uid: person.uid } })}
    >
      {photo && <Card.Cover source={{ uri: photo }} resizeMode="contain" style={styles.photo} />}
      <Card.Content style={styles.content}>
        <Text variant="titleMedium">{person.title}</Text>
        {person.description && (
          <Text variant="bodyMedium" numberOfLines={3}>
            {person.description}
          </Text>
        )}
      </Card.Content>
      <Card.Actions>
        <IconButton
          icon={favorite ? 'star' : 'star-outline'}
          accessibilityLabel={favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          disabled={!favoritesReady}
          onPress={() => toggleFavorite(person)}
        />
      </Card.Actions>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 12 },
  photo: { height: 240 },
  content: { paddingTop: 12, gap: 4 },
});
