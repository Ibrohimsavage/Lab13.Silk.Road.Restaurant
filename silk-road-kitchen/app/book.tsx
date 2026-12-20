import { router } from 'expo-router';
import { ScrollView, Text, TextInput, View } from 'react-native';
import { useBooking } from '../src/BookingContext';
import { Button, Card, Heading, styles } from '../src/ui';

export default function BookScreen() {
  const { draftDate, setDraftDate, draftTime, setDraftTime, draftGuests, setDraftGuests } = useBooking();
  const [message, setMessage] = React.useState('');
  function findTable() {
    if (!draftDate.trim() || !draftTime.trim() || draftGuests < 1) {
      setMessage('Please enter a date, time and a valid number of guests.');
      return;
    }
    // Mock rule: Friday/Saturday at 19:00 is fully booked.
    if ((draftDate.toLowerCase().includes('friday') || draftDate.toLowerCase().includes('saturday')) && draftTime === '19:00') {
      setMessage('Sorry, no table is free at this time. Please try 18:00 or 20:00.');
      return;
    }
    setMessage('');
    router.push('/preorder');
  }
  return (
    <ScrollView style={styles.page}>
      <Heading>Book a Table</Heading>
      <Card>
        <Text style={styles.text}>Date (example: Friday, December 25)</Text>
        <TextInput value={draftDate} onChangeText={setDraftDate} style={input} placeholder="Enter date" />
        <Text style={styles.text}>Time (example: 18:00)</Text>
        <TextInput value={draftTime} onChangeText={setDraftTime} style={input} placeholder="18:00" />
        <Text style={styles.text}>Number of guests</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <Button title="−" secondary onPress={() => setDraftGuests(Math.max(1, draftGuests - 1))} />
          <Text style={styles.text}>{draftGuests}</Text>
          <Button title="+" secondary onPress={() => setDraftGuests(Math.min(12, draftGuests + 1))} />
        </View>
        <Button title="Find a table" onPress={findTable} />
        {!!message && <Text style={{ color: '#a3332b', fontSize: 15, fontWeight: '600' }}>{message}</Text>}
      </Card>
    </ScrollView>
  );
}
const input = { borderWidth: 1, borderColor: '#c9aa8b', backgroundColor: '#fff', borderRadius: 8, padding: 12, fontSize: 16, marginVertical: 8 };
import React from 'react';
