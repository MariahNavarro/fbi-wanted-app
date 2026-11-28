import { router, useLocalSearchParams } from 'expo-router';
import { Linking, ScrollView, StyleSheet } from 'react-native';
import { Button, Card, List, Text } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Loading from '../../components/Loading';
import Message from '../../components/Message';
import { useWanted } from '../../context/WantedContext';

function removeHtml(text) {
  return text
    ?.replace(/<\/p>|<br\s*\/?>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .trim();
}

export default function DetailsScreen() {
  const { uid } = useLocalSearchParams();
  const { items, favorites, loading, favoritesReady, isFavorite, toggleFavorite } = useWanted();
  const insets = useSafeAreaInsets();

  const person =
    items.find((item) => item.uid === uid) ?? favorites.find((item) => item.uid === uid);

  if (!person) {
    if (loading || !favoritesReady) return <Loading />;
    return (
      <Message
        text="Registro não encontrado."
        buttonLabel="Voltar para a lista"
        onPress={() => router.dismissTo('/')}
      />
    );
  }

  const favorite = isFavorite(person.uid);
  const photo = person.images?.[0]?.large ?? person.images?.[0]?.thumb;

  const info = [
    ['Sexo', person.sex],
    ['Cabelo', person.hair],
    ['Olhos', person.eyes],
    ['Nacionalidade', person.nationality],
    ['Recompensa', removeHtml(person.reward_text)],
  ].filter(([, value]) => value);

  const sections = [
    ['Aviso', removeHtml(person.warning_message)],
    ['Acusação', removeHtml(person.caution)],
    ['Detalhes', removeHtml(person.details)],
  ].filter(([, value]) => value);

  return (
    <ScrollView contentContainerStyle={[styles.container, { paddingBottom: 16 + insets.bottom }]}>
      <Card>
        {photo && <Card.Cover source={{ uri: photo }} resizeMode="contain" style={styles.photo} />}
        <Card.Content style={styles.content}>
          <Text variant="headlineSmall">{person.title}</Text>
          {person.description && <Text variant="bodyLarge">{person.description}</Text>}
        </Card.Content>
      </Card>

      <Button
        mode={favorite ? 'outlined' : 'contained'}
        icon={favorite ? 'star' : 'star-outline'}
        disabled={!favoritesReady}
        onPress={() => toggleFavorite(person)}
      >
        {favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
      </Button>

      {info.map(([label, value]) => (
        <List.Item key={label} title={label} description={value} descriptionNumberOfLines={10} />
      ))}

      {sections.map(([label, value]) => (
        <Card key={label} mode="outlined">
          <Card.Content style={styles.section}>
            <Text variant="titleMedium">{label}</Text>
            <Text variant="bodyMedium">{value}</Text>
          </Card.Content>
        </Card>
      ))}

      {person.url && (
        <Button icon="open-in-new" onPress={() => Linking.openURL(person.url)}>
          Ver no site do FBI
        </Button>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  photo: { height: 320 },
  content: { paddingTop: 12, gap: 4 },
  section: { gap: 8 },
});
