import { ScrollView, Text } from 'react-native';
import { useBooking } from '../../src/BookingContext';
import { money } from '../../src/menu';
import { Card, Heading, styles } from '../../src/ui';

export default function BookingsScreen() {
  const { bookings } = useBooking();
  return (
    <ScrollView style={styles.page} contentContainerStyle={{ paddingBottom: 30 }}>
      <Heading>My Bookings</Heading>
      {bookings.length === 0 ? (
        <Card><Text style={styles.text}>You do not have any bookings yet.</Text></Card>
      ) : bookings.map(booking => (
        <Card key={booking.id}>
          <Text style={styles.subheading}>Booking #{booking.id}</Text>
          <Text style={styles.text}>{booking.date} at {booking.time}</Text>
          <Text style={styles.text}>Guests: {booking.guests} · Table: {booking.tableNumber}</Text>
          <Text style={styles.text}>Status: {booking.status}</Text>
          {booking.items.map(row => <Text key={row.item.id} style={styles.small}>{row.item.name} × {row.quantity}</Text>)}
          <Text style={[styles.text, { fontWeight: '800', marginTop: 6 }]}>{money(booking.totalUZS)}</Text>
        </Card>
      ))}
    </ScrollView>
  );
}
