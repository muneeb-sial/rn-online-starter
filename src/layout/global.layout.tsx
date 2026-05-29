import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import '../../global.css';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';
import { Toaster } from 'sonner-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

export default function GlobalMainLayout() {
  const queryClient = new QueryClient();
  return (
    <GluestackUIProvider mode="dark">
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <Toaster />
        </QueryClientProvider>
        <Stack />
      </SafeAreaProvider>
    </GluestackUIProvider>
  );
}
