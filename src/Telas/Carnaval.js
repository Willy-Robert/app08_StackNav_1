import React from "react";
import { ScrollView, View, Text, Image, StyleSheet } from 'react-native';

function Carnaval() {
  let img1 = require('../Imagens/carnaval.png')
  let img2 = require('../Imagens/canavalAntigo.jpg')
  let autor = 'Willy Robert';
  let data = '22/05/2026';
  return (
    <ScrollView style={styles.fundo} contentContainerStyle={styles.conteudo}>
      <View style={styles.cabecalho}>
        <Image source={img1} style={styles.imagem} />
        <View style={styles.titulos}>
          <Text style={styles.tituloPequeno}>CARNAVAL</Text>
          <Text style={styles.tituloGrande}>Curiosidades</Text>
        </View>
      </View>
      <View style={styles.corpo}>
        <Text style={styles.subtitulo}>Introdução:</Text>
        <Text style={styles.texto}>
          O carnaval brasileiro é muito mais do que uma simples festa; é uma expressão cultural que impulsiona a economia e a divulgação do país. Com seu poder de atrair turistas de todo o mundo e gerar empregos e renda, o carnaval se tornou um gera de renda e também um verdadeiro símbolo de identidade nacional.
        </Text>
        <Text style={styles.textoDestaque}>
          Mas, enga-se quem pensa que o carnaval é uma festa que teve origem no Brasil.
        </Text>
        <Text style={styles.subtitulo}>Origens</Text>
        <Text style={styles.texto}>
          Para ter início as controvérsias, encontramos relatos de especialistas que associam os carnavalescos a rituais e celebrações de civilizações antigas. Conforme alguns estudos, os grandes festejos tiveram raízes em rituais e festas de antigas civilizações egípcias e gregas.
        </Text>
        <Text style={styles.subtitulo}>Curiosidades: Egito</Text>
        <Image source={img2} style={styles.imagemCorpo} />
        <Text style={styles.texto}>
          Entre pirâmides e esfinges, a origem do Carnaval pode vir dos egípcios. Vestidos com máscaras, em suntuosas festas repletas de dança, a intenção do povo era celebrar e homenagear os deuses.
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
  textoDestaque: {
    color: '#cc0000',
    fontSize: 12,
    lineHeight: 16,
    textAlign: 'center',
    marginVertical: 8,
  },
  imagemCorpo: {
    width: 70,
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

export default Carnaval;
