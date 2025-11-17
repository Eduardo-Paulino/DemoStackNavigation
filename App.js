import { NavigationContainer } from '@react-navigation/native';
import Main from './components/Main';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Screen1 from './components';
import Screen2 from './components';

export default function App() {
  const stack = createNativeStackNavigator();

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Home'>
        <Stack.Screen
          name="Home"
          component={Main}
        />
        <Stack.Screen
          name="Pantalla1"
          component={Screen1}
        />
        <Stack.Screen
          name="Pantalla2"
          component={Screen2}
        />
      </Stack.Navigator>
    </NavigationContainer>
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
