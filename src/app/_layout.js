import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { MD3LightTheme, PaperProvider } from 'react-native-paper';

import AppHeader from '../components/AppHeader';
import { WantedProvider } from '../context/WantedContext';

const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#0b3d91',
  },
};

export default function RootLayout() {
  return (
    <PaperProvider theme={theme}>
      <WantedProvider>
        <Stack
          screenOptions={{
            header: (props) => <AppHeader {...props} />,
            contentStyle: { backgroundColor: theme.colors.background },
          }}
        >
          <Stack.Screen name="index" options={{ title: 'Procurados do FBI', showFavorites: true }} />
          <Stack.Screen name="favoritos" options={{ title: 'Favoritos' }} />
          <Stack.Screen name="detalhes/[uid]" options={{ title: 'Detalhes' }} />
        </Stack>
        <StatusBar style="dark" />
      </WantedProvider>
    </PaperProvider>
  );
}
