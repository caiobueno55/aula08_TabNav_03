import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  containerHome: {
    flex: 1,
    backgroundColor: '#111827',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  tituloHome: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#facc15',
    textAlign: 'center',
    marginBottom: 20,
  },

  textoHome: {
    fontSize: 20,
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 15,
  },

  container: {
    flex: 1,
    backgroundColor: '#1f2937',
    padding: 15,
  },

  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#facc15',
  },

  card: {
    backgroundColor: '#111827',
    borderRadius: 12,
    marginBottom: 15,
    padding: 10,
    borderWidth: 2,
    borderColor: '#dc2626',
  },

  imagem: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    marginBottom: 10,
  },

  cardTexto: {
    fontSize: 20,
    color: '#ffffff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});