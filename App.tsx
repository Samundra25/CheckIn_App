import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import SetupScreen from './src/screens/SetupScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import CheckInScreen from './src/screens/CheckInScreen';
import SuccessScreen from './src/screens/SuccessScreen';

import { loadClinicData } from './src/services/storage';
import { useClinicStore } from './src/store/clinicStore';

const Stack = createStackNavigator();

export default function App() {
  const [loading, setLoading] = useState(true);
  const [initialRoute, setInitialRoute] = useState<'Setup' | 'Welcome'>('Setup');
  const setClinicData = useClinicStore(s => s.setClinicData);

  useEffect(() => {
    const init = async () => {
      try {
        // ✅ Check if clinic is already saved on device
        const saved = await loadClinicData();

        if (saved && saved.clinic?.id) {
          // ✅ Restore clinic data from device storage
          setClinicData(saved);
          setInitialRoute('Welcome');
        } else {
          // ✅ First time — go to setup
          setInitialRoute('Setup');
        }
      } catch {
        setInitialRoute('Setup');
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  // ✅ Show loading spinner while checking storage
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#E6EBF4' }}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName={initialRoute}
          screenOptions={{ headerShown: false, gestureEnabled: false }}
        >
          {/* ✅ Setup — only shows first time */}
          <Stack.Screen name="Setup" component={SetupScreen} />

          {/* ✅ Main app screens */}
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="CheckIn" component={CheckInScreen} />
          <Stack.Screen name="Success" component={SuccessScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}