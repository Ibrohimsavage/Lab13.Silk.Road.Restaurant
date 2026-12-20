import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, Text } from 'react-native';
import { MENU, money } from '../../src/menu';
import { Button, Card, Heading, styles } from '../../src/ui';

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = MENU.find(dish => dish.id === id);
  if (!item) return <ScrollView style={styles.page}><Text style={styles.text}>Dish not found.</Text></ScrollView>;
  return (
    <ScrollView style={styles.page}>
      <Heading>Dish Details</Heading>
      <Card>
        <Text style={{ fontSize: 22, fontWeight: '800', color: '#4b2e18' }}>{item.name}</Text>
        <Text style={[styles.text, { marginTop: 10 }]}>{item.description}</Text>
        <Text style={[styles.text, { marginTop: 10 }]}>Price: {money(item.priceUZS)}</Text>
        <Text style={styles.text}>Preparation time: {item.prepMinutes} minutes</Text>
      </Card>
      <Button title="Add to pre-order" onPress={() => router.push('/preorder')} />
    </ScrollView>
  );
}
