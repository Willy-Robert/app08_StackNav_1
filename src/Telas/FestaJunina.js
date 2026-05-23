import React from "react";
import { ScrollView, View, Text, Image, StyleSheet } from 'react-native';

function FestaJunina() {
  let img1 = require('../Imagens/festaJunina.png')
  let img2 = require('../Imagens/festaJunina1.jpg')
  let autor = 'Willy Robert';
  let data = '22/05/2026';
  return (
    <ScrollView style={styles.fundo} contentContainerStyle={styles.conteudo}>
      <View style={styles.cabecalho}>
        <Image source={img1} style={styles.imagem} />
        <View style={styles.titulos}>
          <Text style={styles.tituloPequeno}>FESTA JUNINA</Text>
          <Text style={styles.tituloGrande}>Curiosidades</Text>
        </View>
      </View>
      <View style={styles.corpo}>
        <Text style={styles.subtitulo}>Introdução:</Text>
        <Text style={styles.texto}>
          Festas juninas no Brasil, também conhecidas como festas de São João ou festas da roça, são celebrações tradicionais de origem europeia que foram adaptadas ao solo brasileiro ao longo dos anos e incorporaram elementos do campo e da cultura popular.
        </Text>
        <Text style={styles.subtitulo}>Origens</Text>
        <Text style={styles.texto}>
          A origem da festa junina é pagã, ou seja, é contrária à doutrina cristã, porque os festas de junho eram originadas em festas juninas homenageando os deuses da natureza e da fertilidade e pediam fartura nas safras, pois em geral eram realizadas no final do período de colheita de cereais.
        </Text>
        <Text style={styles.subtituloMaior}>Qual é o significado da festa de São João?</Text>
        <Image source={img2} style={styles.imagemCorpo} />
        <Text style={styles.texto}>
          As festas do mês de junho fazem referência a três santos: Santo Antônio, São João e São Pedro. A festa de São João, no dia 24, comemora o nascimento de João Batista. Já o dia de Santo Antônio, 13 de junho, e o Dia de São Pedro, 29, marcam a data da morte dos dois santos.
        </Text>
      </View>
      <View style={styles.rodape}>
        <Text style={styles.autor}>{autor}</Text>
        <Text style={styles.data}>{data}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  conteudo: {
    borderWidth: 5,
    borderColor: '#8b0000',
    margin: 18,
    paddingBottom: 8,
  },
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#999999',
  },
  titulos: {
    flex: 1,
    alignItems: 'flex-end',
  },
  tituloPequeno: {
    color: '#8b0000',
    fontSize: 9,
    marginBottom: 2,
  },
  tituloGrande: {
    color: '#000000',
    fontSize: 22,
  },
  imagem: {
    width: 88,
    height: 44,
    resizeMode: 'contain',
  },
  corpo: {
    paddingHorizontal: 12,
    paddingTop: 12,
  },
  subtitulo: {
    color: '#8b0000',
    fontSize: 14,
    marginTop: 10,
    marginBottom: 6,
  },
  subtituloMaior: {
    color: '#cc0000',
    fontSize: 14,
    marginTop: 10,
    marginBottom: 6,
  },
  texto: {
    color: '#111111',
    fontSize: 10,
    lineHeight: 14,
    textAlign: 'justify',
    marginBottom: 8,
  },
  imagemCorpo: {
    width: 90,
    height: 70,
    resizeMode: 'contain',
    marginBottom: 6,
    alignSelf: 'center',
  },
  rodape: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingTop: 8,
  },
  autor: {
    fontSize: 8,
    color: '#444444',
  },
  data: {
    fontSize: 8,
    color: '#444444',
  },
});

export default FestaJunina;
