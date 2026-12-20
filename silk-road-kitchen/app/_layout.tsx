import { Stack } from 'expo-router';
import { BookingProvider } from '../src/BookingContext';

export default function RootLayout() {
  return (
    <BookingProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </BookingProvider>
  );
}
