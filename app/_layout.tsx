import useAuthStore from '@/Store/Auth.store';
import * as Sentry from '@sentry/react-native';
import { useFonts } from 'expo-font';
import { SplashScreen, Stack } from "expo-router";
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import './global.css';

Sentry.init({
  dsn: 'https://e2fc21c204f6bab3389fa51ad2ef06ca@o4510480894918656.ingest.us.sentry.io/4510481134911488',

  // Adds more context data to events (IP address, cookies, user, etc.)
  // For more information, visit: https://docs.sentry.io/platforms/react-native/data-management/data-collected/
  sendDefaultPii: true,

  // Enable Logs
  enableLogs: true,

  // Configure Session Replay
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1,
  integrations: [Sentry.mobileReplayIntegration(), Sentry.feedbackIntegration()],

  // uncomment the line below to enable Spotlight (https://spotlightjs.com)
  // spotlight: __DEV__,
});

export default Sentry.wrap(function RootLayout() {
  const [fontLoaded, error] = useFonts({
    'Quicksand-Bold': require('../assets/fonts/Quicksand-Bold.ttf'),
    'Quicksand-Light': require('../assets/fonts/Quicksand-Light.ttf'),
    'Quicksand-Medium': require('../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Regular': require('../assets/fonts/Quicksand-Regular.ttf'),
    'Quicksand-SemiBold': require('../assets/fonts/Quicksand-SemiBold.ttf'),
  });
  const {isLoading,fetchAuthenticatedUser}=useAuthStore();

  useEffect(() => {
    if (error) throw error
    if (fontLoaded) SplashScreen.hideAsync();
  }, [fontLoaded, error]);

  useEffect(()=>{
    fetchAuthenticatedUser()
  },[]);
  if(!fontLoaded || isLoading) return null;

  return (
    <SafeAreaProvider className='flex-1'>
      <Stack screenOptions={{
        headerShown: false,
      }}>
        {/* <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(auth)" /> */}
      </Stack>
    </SafeAreaProvider>
  )

});