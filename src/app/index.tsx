import { useState } from 'react';
import { View, Text, FlatList, StyleSheet, Pressable, SafeAreaView } from 'react-native';
import MenuCard from './components/MenuCard';

const CAFE_NAME = 'Campus Hasssam Cafe';

const MENU = [
  { id: '1', name: 'Zinger Burger', price: 350, details: 'Crispy chicken patty with mayo' },
  { id: '2', name: 'Loaded Fries',   price: 250 ,details:"anyone"},
  { id: '3', name: 'Mint Margarita', price: 150, details: 'Fresh mint and lemon blend' },
  { id: '4', name: 'Chicken Shawarma', price: 200, details: 'Special garlic sauce and pickles' },
  { id: '5', name: 'Fudge Brownie', price: 180 ,details:"anyone"}
];

export default function HomeScreen() {
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  function handleAddToOrder(item: any) {
    setCount(count + 1);
    setTotal(total + item.price);
  }

  function handleClear() {
    setCount(0);
    setTotal(0);
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerArea}>
        <Text style={styles.cafeName}>{CAFE_NAME}</Text>
        {MENU.length === 0 ? (
          <Text style={styles.empty}>No items found</Text>
        ) : (
          <Text style={styles.countText}>{MENU.length} items on the menu</Text>
        )}
      </View>

      <FlatList
        data={MENU}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAddToOrder(item)}
          />
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />

      <View style={styles.footer}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryText}>Items: <Text style={styles.boldText}>{count}</Text></Text>
          <Text style={styles.summaryText}>Total: <Text style={styles.boldText}>Rs. {total}</Text></Text>
        </View>
        
        <Pressable style={styles.clearButton} onPress={handleClear}>
          <Text style={styles.clearButtonText}>Clear Order</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6fa' },
  headerArea: { paddingVertical: 15, backgroundColor: '#fff', marginBottom: 10, borderBottomWidth: 1, borderColor: '#eee' },
  cafeName:  { fontSize: 26, fontWeight: '900', textAlign: 'center', color: '#2c3e50', letterSpacing: 1 },
  countText: { fontSize: 15, textAlign: 'center', marginTop: 5, color: '#7f8c8d', fontWeight: '500' },
  empty:     { fontSize: 16, textAlign: 'center', marginTop: 10, color: '#e74c3c', fontWeight: 'bold' },
  
  footer:    { 
    padding: 20, 
    backgroundColor: '#fff', 
    borderTopWidth: 1, 
    borderColor: '#eee',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 10,
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  summaryText: { fontSize: 18, color: '#555' },
  boldText: { fontWeight: 'bold', color: '#2c3e50' },
  
  clearButton: {
    backgroundColor: '#e74c3c', 
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});