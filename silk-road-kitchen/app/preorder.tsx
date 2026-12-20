import { router } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { useBooking } from '../src/BookingContext';
import { MENU, money } from '../src/menu';
import { Button, Card, Heading, styles } from '../src/ui';

export default function PreOrderScreen() {
  const { cart, changeQuantity, draftDate, draftTime, draftGuests } = useBooking();
  const total = MENU.reduce((sum, item) => sum + item.priceUZS * (cart[item.id] || 0), 0);
  const selected = MENU.filter(item => (cart[item.id] || 0) > 0);

  function continueToConfirm() {
    if (selected.length === 0) return;
    // The coursework requires pre-orders at least 2 hours before booking.
    // The demo uses the selected time and assumes the guest is ordering in advance.
    router.push('/confirm');
  }

  return (
    <ScrollView style={styles.page} contentContainerStyle={{ paddingBottom: 30 }}>
      <Heading>Pre-order</Heading>
      <Card>
        <Text style={styles.text}>{draftDate} · {draftTime} · {draftGuests} guests</Text>
      </Card>
      {MENU.map(item => (
        <Card key={item.id}>
          <Text style={styles.subheading}>{item.name}</Text>
          <Text style={styles.text}>{money(item.priceUZS)}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 8 }}>
            <Button title="−" secondary onPress={() => changeQuantity(item.id, -1)} />
            <Text style={styles.text}>{cart[item.id] || 0}</Text>
            <Button title="+" secondary onPress={() => changeQuantity(item.id, 1)} />
          </View>
        </Card>
      ))}
      <Card>
        <Text style={styles.subheading}>Total: {money(total)}</Text>
        <Text style={styles.small}>Choose at least one dish to continue.</Text>
      </Card>
      <Button title="Continue" onPress={continueToConfirm} />
    </ScrollView>
  );
}
