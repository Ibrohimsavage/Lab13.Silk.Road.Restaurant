import { router } from 'expo-router';
import { ScrollView, Text, Pressable } from 'react-native';
import { MENU, money } from '../../src/menu';
import { Card, Heading, styles } from '../../src/ui';

export default function MenuScreen() {
  const categories = [...new Set(MENU.map(item => item.category))];
  return (
    <ScrollView style={styles.page} contentContainerStyle={{ paddingBottom: 30 }}>
      <Heading>Our Menu</Heading>
      {categories.map(category => (
        <ReactCategory key={category} category={category} />
      ))}
    </ScrollView>
  );
}

function ReactCategory({ category }: { category: string }) {
  return (
    <>
      <Text style={styles.subheading}>{category}</Text>
      {MENU.filter(item => item.category === category).map(item => (
        <Pressable key={item.id} onPress={() => router.push({ pathname: '/dish/[id]', params: { id: item.id } })}>
          <Card>
            <Text style={{ fontSize: 17, fontWeight: '700', color: '#4b2e18' }}>{item.name}</Text>
            <Text style={styles.text}>{money(item.priceUZS)}</Text>
            <Text style={styles.small}>Preparation: {item.prepMinutes} minutes · Tap for details</Text>
          </Card>
        </Pressable>
      ))}
    </>
  );
}
