import { router } from 'expo-router';
import { Appbar } from 'react-native-paper';

export default function AppHeader({ options, back }) {
  return (
    <Appbar.Header elevated>
      {back && <Appbar.BackAction onPress={() => router.back()} />}
      <Appbar.Content title={options.title} />
      {options.showFavorites && (
        <Appbar.Action
          icon="star"
          accessibilityLabel="Ver favoritos"
          onPress={() => router.push('/favoritos')}
        />
      )}
    </Appbar.Header>
  );
}
