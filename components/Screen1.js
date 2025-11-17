import { StyleSheet, Text, View } from 'react-native';

export default function Screen1() {
  return (
    <View style={styles.container}>
        <Text style={styles.text}>
            Esta es la pantalla 1
        </Text>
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
