import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import NoteDetailScreen from '../screens/NoteDetailScreen.js';
import NoteEditorScreen from '../screens/NoteEditorScreen.js';
import NotesListScreen from '../screens/NotesListScreen.js';


const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();


function NotesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Notes" component={NotesListScreen} />
      <Stack.Screen name="Detail" component={NoteDetailScreen} />
      <Stack.Screen name="Editor" component={NoteEditorScreen} />
    </Stack.Navigator>
  )
}

function Index() {

  return (
    <SafeAreaProvider>

      <Tab.Navigator>
        <Tab.Screen name='Home' component={NotesStack} options={{ tabBarLabel: 'home' }} />
        <Tab.Screen name='Create' component={NoteEditorScreen} options={{ tabBarLabel: 'create note' }} />
      </Tab.Navigator>

    </SafeAreaProvider>
  )
}

export default Index;