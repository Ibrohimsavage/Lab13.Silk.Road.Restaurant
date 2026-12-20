import React from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

export const colors = {
  brown: '#4b2e18', orange: '#9b4d19', cream: '#fffaf0',
  pale: '#f4e7d5', green: '#2f6b45', red: '#a3332b', white: '#ffffff'
};

export function Button({ title, onPress, secondary = false }: {
  title: string; onPress: () => void; secondary?: boolean
}) {
  return (
    <Pressable onPress={onPress} style={[styles.button, secondary && styles.secondary]}>
      <Text style={[styles.buttonText, secondary && styles.secondaryText]}>{title}</Text>
    </Pressable>
  );
}

export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Heading({ children }: { children: React.ReactNode }) {
  return <Text style={styles.heading}>{children}</Text>;
}

export const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.cream, padding: 18 },
  heading: { fontSize: 24, fontWeight: '800', color: colors.brown, marginBottom: 14 },
  subheading: { fontSize: 17, fontWeight: '700', color: colors.brown, marginBottom: 7 },
  text: { color: colors.brown, fontSize: 16, lineHeight: 23 },
  small: { color: '#6d5846', fontSize: 13 },
  card: { backgroundColor: colors.white, borderRadius: 14, padding: 15, marginBottom: 12, borderWidth: 1, borderColor: '#ead8c2' },
  button: { minHeight: 56, borderRadius: 12, backgroundColor: colors.orange, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, marginVertical: 6 },
  secondary: { backgroundColor: colors.pale, borderWidth: 1, borderColor: colors.orange },
  buttonText: { color: colors.white, fontSize: 18, fontWeight: '700' },
  secondaryText: { color: colors.brown },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
});
