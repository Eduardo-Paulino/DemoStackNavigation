import { useNavigation } from '@react-navigation/native';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function Screen2() {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
        <Text style={styles.text}>
            Esta es la pantalla 2
        </Text>
        <Button
          title='Ir a pantalla 1'
          onPress={() => navigation.navigate('Pantalla1')}
        />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 24,
  },
});
