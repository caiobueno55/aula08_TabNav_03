import React from 'react';
import {
  View,
  Text,
  Image,
  FlatList
} from 'react-native';

import styles from './style';

const carrosNovos = [
  {
    nome: 'Toyota Corolla',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Toyota_Corolla_Limousine_Hybrid_Genf_2019_1Y7A5576.jpg/1280px-Toyota_Corolla_Limousine_Hybrid_Genf_2019_1Y7A5576.jpg',
  },
  {
    nome: 'Honda Civic',
    imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAO3CqHvzCsHYpPpyf6sHW5VOHGy6FYmuvUA&s',
  },
  {
    nome: 'Volkswagen Nivus',
    imagem: 'https://s2-autoesporte.glbimg.com/R3oJb0m_VhYOC7lfnxRfgb1ir1M=/0x0:1920x1280/888x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_cf9d035bf26b4646b105bd958f32089d/internal_photos/bs/2025/H/k/JOmZ4sTpe4XJUyFH9IBA/nivus-gts-2.jpg',
  },
  {
    nome: 'Chevrolet Tracker',
    imagem: 'https://cdn.motor1.com/images/mgl/Ak47wN/s1/chevrolet-tracker-2026.jpg',
  },
  {
    nome: 'Jeep Compass',
    imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2GM0toFjUdjTz9AKvzddXYdRN4QIB3ZqqDw&s',
  },
];

export default function Novos() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Carros Novos
      </Text>

      <FlatList
        data={carrosNovos}
        keyExtractor={(item) => item.nome}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: item.imagem }}
              style={styles.imagem}
            />

            <Text style={styles.cardTexto}>
              {item.nome}
            </Text>
          </View>
        )}
      />
    </View>
  );
}