import React from 'react';
import {
  View,
  Text,
  Image,
  FlatList
} from 'react-native';

import styles from './style';

const carrosAntigos = [
  {
    nome: 'Volkswagen Fusca',
    imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUO6JigVkik6NG7DelJ-4VnZtFUXAyjEntSlRSN_rY&s',
  },
  {
    nome: 'Chevrolet Opala',
    imagem: 'https://classic.exame.com/wp-content/uploads/2024/03/OPALA-LUXO.jpg?quality=70&strip=info&w=1024',
  },
  {
    nome: 'Ford Maverick',
    imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8J9IiLKFsk4Cc2vooAdqCbqzYAGz5nSl0cw&s',
  },
  {
    nome: 'Chevrolet Chevette',
    imagem: 'https://image1.mobiauto.com.br/images/api/images/v1.0/209371427/transform/fl_progressive,f_webp,q_auto',
  },
  {
    nome: 'Dodge Charger',
    imagem: 'https://auto-drive.pt/wp-content/uploads/2022/01/1969-dodge-charger-hellcat-restomod-by-ringbrothers-1.jpg',
  },
];

export default function Antigos() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Carros Antigos
      </Text>

      <FlatList
        data={carrosAntigos}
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