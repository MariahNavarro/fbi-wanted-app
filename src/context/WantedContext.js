import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';

const API_URL = 'https://api.fbi.gov/wanted/v1/list';
const STORAGE_KEY = '@procurados:favoritos';

const WantedContext = createContext(null);

export function WantedProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [favoritesReady, setFavoritesReady] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setItems(data.items ?? []))
      .catch(() => setError('Erro ao carregar dados'))
      .finally(() => setLoading(false));
  }, [attempt]);

  const loadItems = () => {
    setLoading(true);
    setError(null);
    setAttempt((current) => current + 1);
  };

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((saved) => {
        if (saved) setFavorites(JSON.parse(saved));
        setFavoritesReady(true);
      })
      .catch((e) => console.warn('Erro ao ler os favoritos', e));
  }, []);

  useEffect(() => {
    if (!favoritesReady) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(favorites)).catch((e) =>
      console.warn('Erro ao salvar os favoritos', e)
    );
  }, [favorites, favoritesReady]);

  const isFavorite = (uid) => favorites.some((item) => item.uid === uid);

  const toggleFavorite = (person) => {
    setFavorites((current) =>
      current.some((item) => item.uid === person.uid)
        ? current.filter((item) => item.uid !== person.uid)
        : [...current, person]
    );
  };

  const value = {
    items,
    loading,
    error,
    loadItems,
    favorites,
    favoritesReady,
    isFavorite,
    toggleFavorite,
  };

  return <WantedContext.Provider value={value}>{children}</WantedContext.Provider>;
}

export function useWanted() {
  return useContext(WantedContext);
}
