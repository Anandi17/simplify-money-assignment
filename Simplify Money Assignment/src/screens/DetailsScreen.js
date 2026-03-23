import { View, Text, StyleSheet } from 'react-native';

export default function DetailsScreen({ route }) {
  const { metal } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{metal.name}</Text>
      <Text>Price: ₹{metal.price}</Text>
      <Text>Open: ₹{metal.open}</Text>
      <Text>Close: ₹{metal.close}</Text>
      <Text>Date: {metal.date}</Text>
      <Text>Time: {metal.time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold' },
});