import { router, useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';
import { Button, Card, Heading, styles } from '../src/ui';

export default function ConfirmedScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View style={styles.page}>
      <Heading>Booking Confirmed!</Heading>
      <Card>
        <Text style={[styles.text, { fontWeight: '800', fontSize: 20 }]}>Your booking number is #{id}</Text>
        <Text style={styles.text}>We look forward to seeing you at Silk Road Kitchen.</Text>
      </Card>
      <Button title="View My Bookings" onPress={() => router.replace('/(tabs)/bookings')} />
      <Button title="Back to Home" secondary onPress={() => router.replace('/(tabs)')} />
    </View>
  );
}
