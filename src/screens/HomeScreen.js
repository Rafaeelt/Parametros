import { View, Text, Button, ScrollView } from 'react-native';

export default function HomeScreen({ navigation }) {

const alunos = [
    { id: 1, nome: 'João', idade: 16, curso: 'Desenvolvimento', cidade: 'Manoel Ribas' },
    { id: 2, nome: 'Maria', idade: 17, curso: 'Informática', cidade: 'Máringa' },
    { id: 3, nome: 'Carlos', idade: 18, curso: 'Robótica', cidade: 'Ivaiporã' },
    { id: 4, nome: 'Tatiana', idade: 18, curso: 'Robótica', cidade: 'Guarapuava' }
];

return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
    <Text style={{ fontSize: 20, marginBottom: 10 }}>
        Lista de Alunos:
    </Text>

    {alunos.map((aluno) => (
        <View key={aluno.id} style={{ marginBottom: 10 }}>
        <Button
            title={aluno.nome}
            onPress={() =>
            navigation.navigate('Detalhes', { aluno })
            }
        />
        </View>
    ))}
    </ScrollView>
);
}