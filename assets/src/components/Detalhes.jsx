import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function DetalhesProdutos({ route, navigation }) {
    const { nome, preco, descricao } = route?.params || { 
        nome: "Produto não selecionado", 
        preco: "", 
        descricao: "Volte e selecione um item." 
    };

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.titulo}>{nome}</Text>
                <Text style={styles.preco}>{preco}</Text>

                <View style={styles.separador} />

                <Text style={styles.descricaoLabel}>Descrição</Text>
                <Text style={styles.descricaoTexto}>{descricao}</Text>
            </View>
            <Button title="Voltar" onPress={() => navigation.goBack()} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        padding: 20, 
        alignItems: 'center', 
        backgroundColor: '#f5f5f5' 
    },
    card: {
        width: '100%',
        backgroundColor: '#fff',
        padding: 30,
        borderRadius: 15,
        elevation: 5,
        marginBottom: 30
    },
    titulo: { fontSize: 28, fontWeight: 'bold', color: '#333' },
    preco: { fontSize: 22, color: 'green', fontWeight: 'bold', marginVertical: 10 },
    separador: { height: 1, backgroundColor: '#ddd', marginVertical: 15 },
    descricaoLabel: { fontSize: 16, fontWeight: 'bold', color: '#666' },
    descricaoTexto: { fontSize: 16, color: '#444', marginTop: 5 }
});