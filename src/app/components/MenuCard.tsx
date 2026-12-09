import { View, Text, StyleSheet, Pressable } from 'react-native';

export default function MenuCard({ name, price, details, onPress }: any) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.price}>Rs. {price}</Text>
      </View>
      <Text style={styles.details}>{details ? details : 'No details yet'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
   
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  name:    { fontSize: 18, fontWeight: 'bold', color: '#333' },
  price:   { fontSize: 16, fontWeight: 'bold', color: '#e67e22' }, 
  details: { fontSize: 14, color: '#7f8c8d', fontStyle: 'italic' },
});