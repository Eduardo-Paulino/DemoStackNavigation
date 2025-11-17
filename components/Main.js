import { useNavigation } from '@react-navigation/native';
import { Button, StyleSheet, View } from 'react-native';

export default function Main() {
const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Button title='Pantalla 1'
        onPress={() => navigation.navigate('Pantalla1')}/>
      
      <Button title='Pantalla 2'
        onPress={() => navigation.navigate('Pantalla2')}/>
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
});
