import React from "react";
import { ScrollView, View, Text, Image, StyleSheet } from 'react-native';

function Halloween() {
  let img1 = require('../Imagens/halloween1.png')
  let img2 = require('../Imagens/halloween2.png')
  let img3 = require('../Imagens/halloween3.png')
  let autor = 'Willy Robert';
  let data = '22/05/2026';
  return (
    <ScrollView style={styles.fundo} contentContainerStyle={styles.conteudo}>
      <View style={styles.cabecalho}>
        <Image source={img1} style={styles.imagem} />
        <View style={styles.titulos}>
          <Text style={styles.tituloPequeno}>HALLOWEEN</Text>
          <Text style={styles.tituloGrande}>Curiosidades</Text>
        </View>
      </View>
      <View style={styles.corpo}>
        <Text style={styles.subtitulo}>Introdução:</Text>
        <Text style={styles.texto}>
          O significado de Halloween está relacionado ao sentido do próprio dia em si. De acordo com Tiago de Gênero, o nome teria vindo da expressão "All Hallows' Eve" — que, em tradução direta, significa a véspera de Todos os Santos. Isso porque a data antecede o Dia de Todos os Santos.
        </Text>
        <Text style={styles.subtitulo}>Origens</Text>
        <Image source={img2} style={styles.imagemCorpo} />
        <Text style={styles.texto}>
          Os historiadores apontam que a provável origem do Halloween teria sido um festival praticado pelos celtas chamado Samhain. Esse festival era um dos comemorados mais importantes do calendário celta e era realizado como um marco do fim do verão.
        </Text>
        <View style={styles.blocoCuriosidade}>
          <Image source={img3} style={styles.imagemCuriosidade} />
          <View style={styles.textoCuriosidade}>
            <Text style={styles.subtitulo}>Curiosidades:</Text>
            <Text style={styles.subtitulo}>Bruxas</Text>
          </View>
        </View>
        <Text style={styles.texto}>
          Bruxas sempre aparecem como símbolo do Halloween. Pesquisas mostram que, antigamente, nos Estados Unidos, algumas mulheres com aparência estranha e assustadora eram chamadas de bruxas. Essas mulheres eram conhecidas por seus chapéus pontudos e vassouras.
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
  texto: {
    color: '#111111',
    fontSize: 10,
    lineHeight: 14,
    textAlign: 'justify',
    marginBottom: 8,
  },
  imagemCorpo: {
    width: 100,
    height: 70,
    resizeMode: 'contain',
    marginBottom: 6,
    alignSelf: 'center',
  },
  blocoCuriosidade: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 6,
  },
  imagemCuriosidade: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
    marginRight: 12,
  },
  textoCuriosidade: {
    flex: 1,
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

export default Halloween;
