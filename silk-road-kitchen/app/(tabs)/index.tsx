import { router } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { Button, Card, Heading, styles } from '../../src/ui';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.page} contentContainerStyle={{ paddingBottom: 30 }}>
      <Heading>Silk Road Kitchen</Heading>
      <Card>
        <Text style={{ fontSize: 22, fontWeight: '800', color: '#4b2e18' }}>Welcome!</Text>
        <Text style={[styles.text, { marginTop: 8 }]}>Traditional Uzbek food for family and friends.</Text>
        <View style={{ height: 12 }} />
        <Text style={styles.text}>Open daily: 11:00–23:00</Text>
        <Text style={styles.small}>Tashkent, Uzbekistan</Text>
      </Card>
      <Button title="Book a table" onPress={() => router.push('/book')} />
      <Button title="View menu" secondary onPress={() => router.push('/menu')} />
      <Card>
        <Text style={styles.subheading}>Pre-order your dishes</Text>
        <Text style={styles.text}>Choose your food before you arrive, so the kitchen can prepare on time.</Text>
      </Card>
    </ScrollView>
  );
}
