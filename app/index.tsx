import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import NoteEditorScreen from '../screens/NoteEditorScreen.js';
function Index() {
  const Tab = createBottomTabNavigator();


  return (
    <SafeAreaProvider>
      {/* <NavigationContainer>
        



      </NavigationContainer> */}
      <Tab.Navigator>
        <Tab.Screen name='Create' component={NoteEditorScreen} options={{ tabBarLabel: 'create note' }} />


      </Tab.Navigator>

    </SafeAreaProvider>
  )
}

export default Index;