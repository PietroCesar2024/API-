import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './src/screens/HomeScreen';
import DetailScreen from './src/screens/DetailScreen';
import FavoritesScreen from './src/screens/FavoritesScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (recipe) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.idMeal === recipe.idMeal);
      if (exists) {
        return prev.filter((item) => item.idMeal !== recipe.idMeal);
      } else {
        return [...prev, recipe];
      }
    });
  };

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#E63946' },
          headerTintColor: '#FFF',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen
          name="Home"
          options={({ navigation }) => ({
            title: 'Receitas do Chef',
            headerRight: () => (
              <TouchableOpacity onPress={() => navigation.navigate('Favorites')}>
                <Ionicons name="heart" size={24} color="#FFF" style={{ marginRight: 10 }} />
              </TouchableOpacity>
            ),
          })}
        >
          {(props) => (
            <HomeScreen
              {...props}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Details" options={{ title: 'Detalhes da Receita' }}>
          {(props) => (
            <DetailScreen
              {...props}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="Favorites"
          options={{ title: 'Minhas Favoritas' }}
        >
          {(props) => <FavoritesScreen {...props} favorites={favorites} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
