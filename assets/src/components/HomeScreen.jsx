import React from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native"; 

const PRODUTOS = [
    {id: '1', nome: "Notebook Gamer", preco: '4.500', descricao: "Placa de vídeo RTX 3060, processador i7, 16GB RAM, SSD 512GB"},
    {id: '2', nome: "Mouse sem Fio", preco: '150', descricao: "Mouse ergonômico com alta precisão e bateria de longa duração"},
    {id: '3', nome: "Teclado Mecânico", preco: '200', descricao: "Teclado com switches mecânicos, iluminação RGB e design compacto"},
    {id: '4', nome: "Monitor 4K", preco: '2.000', descricao: "Monitor de 27 polegadas com resolução 4K e alta taxa de atualização"},
];

export default function HomeScreen() {
    const navigation = useNavigation(); 

    const renderItem = ({ item }) => (
        <TouchableOpacity 
            style={styles.itemContainer} 
            onPress={() => navigation.navigate('Detalhes', item)} 
        >
            <Text style={styles.itemNome}>{item.nome}</Text> 
            <Text style={styles.itemPreco}>R$ {item.preco}</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Lista de Produtos</Text> 
            
            <FlatList
                data={PRODUTOS}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff' },
    titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
    itemContainer: {
        backgroundColor: '#f0f0f0',
        padding: 20,
        marginBottom: 10,
        borderRadius: 8,
        elevation: 3,
    },
    itemNome: { fontSize: 18, fontWeight: 'bold' },
    itemPreco: { fontSize: 16, color: '#888', marginTop: 5 },
});