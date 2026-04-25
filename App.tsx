//Atividade Avaliativa 3
//Arthur Machado e Danielle Chagas
//25/04/2026


// Importações necessárias do React e React Native
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  Alert,
  TextInput,     
  TouchableOpacity, // Substitui o Button para permitir estilização
  StatusBar,
  KeyboardAvoidingView, // Evita que o teclado sobreponha os inputs
  Platform,
  ScrollView,
} from 'react-native';

export default function App() {

  // Estados para armazenar os valores digitados e o resultado
  const [gasolina, setGasolina] = useState(''); 
  const [alcool, setAlcool] = useState('');
  const [resultado, setResultado] = useState('');

  const calcular = () => {

    // Verifica se os campos estão vazios antes de calcular
    if (!gasolina.trim() || !alcool.trim()) {
      Alert.alert('Erro', 'Preencha todos os campos.', [{ text: 'OK' }]);
      return;
    }

    // Converte string para número, trocando vírgula por ponto
    const valorGasolina = parseFloat(gasolina.replace(',', '.'));
    const valorAlcool = parseFloat(alcool.replace(',', '.'));

    // Valida valores numéricos
    if (isNaN(valorGasolina) || isNaN(valorAlcool)) {
      Alert.alert('Erro', 'Insira valores numéricos válidos.', [{ text: 'OK' }]);
      return;
    }

    if (valorGasolina === 0) { // Impede divisão por zero
      Alert.alert('Erro', 'O valor da gasolina não pode ser 0.', [{ text: 'OK' }]);
      return;
    }

    // Regra: se álcool custar menos de 70% da gasolina, vale a pena abastecer com álcool
    const calculo = valorAlcool / valorGasolina;

    if (calculo < 0.7) {
      setResultado('Abasteça com Álcool');
    } else {
      setResultado('Abasteça com Gasolina');
    }
  }; 

  // Limpa todos os campos e o resultado
  const limpar = () => {
    setGasolina('');
    setAlcool('');
    setResultado('');
  };

  return (
    // KeyboardAvoidingView impede que o teclado cubra os inputs
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f0" />

      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

        {/* Container principal centralizado */}
        <View style={styles.container}>

          {/* Logo do app */}
          <Image
            source={require('./assets/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />

          <Text style={styles.titulo}>Álcool ou Gasolina?</Text>
          <Text style={styles.subtitulo}>Compare os preços e economize</Text>

          {/* Seção de inputs */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Gasolina (R$)</Text>
            <TextInput // CORRIGIDO: TextInput não estava importado no original
              style={styles.input}
              placeholder="Ex: 5,89"
              placeholderTextColor="#aaa"
              keyboardType="numeric"
              value={gasolina}
              onChangeText={setGasolina}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Álcool (R$)</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: 3,99"
              placeholderTextColor="#aaa"
              keyboardType="numeric"
              value={alcool}
              onChangeText={setAlcool}
            />
          </View>

          {/* Botão de calcular — TouchableOpacity permite estilização livre */}
          <TouchableOpacity style={styles.button} onPress={calcular} activeOpacity={0.8}>
            <Text style={styles.buttonText}>Calcular</Text>
          </TouchableOpacity>

          {/* Resultado só aparece quando há um valor definido */}
          {resultado !== '' && (
            <View style={styles.resultadoBox}>
              <Text style={styles.resultado}>{resultado}</Text>
              {/* Botão para limpar e fazer nova consulta */}
              <TouchableOpacity onPress={limpar} style={styles.limparBtn}>
                <Text style={styles.limparTexto}>Limpar</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Dica fixa explicando a regra dos 70% */}
          <Text style={styles.dica}>
            Se o álcool custar menos de <Text style={styles.dicaDestaque}>70%</Text> da gasolina, vale a pena abastecer com álcool.
          </Text>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// Estilos simples e agradáveis com tema claro e toques de verde
const styles = StyleSheet.create({

  scroll: {
    flexGrow: 1, // Garante que o ScrollView ocupe toda a altura disponível
  },

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 28,
    paddingTop: 60,
    paddingBottom: 40,
    backgroundColor: '#f5f5f0', // Fundo off-white suave
  },

  logo: {
    width: 120,
    height: 120,
    marginBottom: 16,
  },

  titulo: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1a1a1a',
    marginBottom: 4,
  },

  subtitulo: {
    fontSize: 14,
    color: '#888',
    marginBottom: 32, // Espaçamento generoso antes dos inputs
  },

  // Agrupa label + input para melhor organização visual
  inputGroup: {
    width: '100%',
    marginBottom: 16,
  },

  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555',
    marginBottom: 6,
    textTransform: 'uppercase', // Deixa os labels mais elegantes
    letterSpacing: 0.8,
  },

  input: {
    width: '100%',
    borderWidth: 1.5,
    borderColor: '#ddd',
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 12, // Bordas arredondadas para visual moderno
    fontSize: 16,
    color: '#1a1a1a',
  },

  button: {
    width: '100%',
    backgroundColor: '#2ecc71', // Verde vibrante como cor de ação principal
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 24,
    // Sombra sutil para dar profundidade ao botão
    shadowColor: '#2ecc71',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  // Caixa de resultado com destaque visual
  resultadoBox: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1.5,
    borderColor: '#e0e0e0',
  },

  resultado: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1a1a1a',
    textAlign: 'center',
    marginBottom: 12,
  },

  limparBtn: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
  },

  limparTexto: {
    color: '#888',
    fontSize: 13,
    fontWeight: '600',
  },

  dica: {
    fontSize: 13,
    color: '#999',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 10,
  },

  dicaDestaque: {
    color: '#2ecc71', // Destaca o valor 70% em verde
    fontWeight: '700',
  },
});
