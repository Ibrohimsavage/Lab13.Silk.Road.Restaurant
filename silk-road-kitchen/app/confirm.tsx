import { router } from 'expo-router';
import { ScrollView, Text } from 'react-native';
import { useBooking } from '../src/BookingContext';
import { MENU, money } from '../src/menu';
import { Button, Card, Heading, styles } from '../src/ui';

export default function ConfirmScreen() {
  const { cart, draftDate, draftTime, draftGuests, addBooking } = useBooking();
  const items = MENU.filter(item => (cart[item.id] || 0) > 0)
    .map(item => ({ item, quantity: cart[item.id] }));
  const totalUZS = items.reduce((sum, row) => sum + row.item.priceUZS * row.quantity, 0);

  function confirm() {
    const id = String(Date.now()).slice(-6);
    addBooking({
      id, date: draftDate, time: draftTime, guests: draftGuests,
      tableNumber: 6, status: 'confirmed', items, totalUZS
    });
    router.replace({ pathname: '/confirmed', params: { id } });
  }

  return (
    <ScrollView style={styles.page}>
      <Heading>Review Booking</Heading>
      <Card>
        <Text style={styles.text}>{draftDate} at {draftTime}</Text>
        <Text style={styles.text}>Guests: {draftGuests}</Text>
        {items.map(row => <Text key={row.item.id} style={styles.text}>{row.item.name} × {row.quantity}</Text>)}
        <Text style={[styles.text, { fontWeight: '800', marginTop: 8 }]}>Total: {money(totalUZS)}</Text>
      </Card>
      <Button title="Confirm booking" onPress={confirm} />
    </ScrollView>
  );
}
