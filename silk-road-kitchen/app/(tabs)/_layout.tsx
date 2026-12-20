import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      headerStyle: { backgroundColor: '#fffaf0' },
      headerTintColor: '#4b2e18',
      tabBarActiveTintColor: '#9b4d19',
      tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
    }}>
      <Tabs.Screen name="index" options={{
        title: 'Home',
        tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" color={color} size={size} />,
      }} />
      <Tabs.Screen name="menu" options={{
        title: 'Menu',
        tabBarIcon: ({ color, size }) => <Ionicons name="restaurant-outline" color={color} size={size} />,
      }} />
      <Tabs.Screen name="bookings" options={{
        title: 'My Bookings',
        tabBarIcon: ({ color, size }) => <Ionicons name="calendar-outline" color={color} size={size} />,
      }} />
    </Tabs>
  );
}
