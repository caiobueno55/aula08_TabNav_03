import React from 'react';
import { View, Text } from 'react-native';

import styles from './style';

export default function Home() {
  return (
    <View style={styles.containerHome}>
      <Text style={styles.tituloHome}>
        Mundo dos Carros
      </Text>

      <Text style={styles.textoHome}>
        Bem-vindo ao app sobre carros antigos e novos.
      </Text>

      <Text style={styles.textoHome}>
        Navegue pelas abas para conhecer alguns modelos.
      </Text>
    </View>
  );
}