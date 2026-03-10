import { Colors } from '@/constants/theme';
import { StyleSheet, Text, View } from 'react-native';

export default function Home() {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Welcome to Perfit!</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.dark.deepVoid,
    },
    text: {
        color: Colors.dark.electricCyan,
        fontSize: 24,
        fontWeight: 'bold',
    },
});
