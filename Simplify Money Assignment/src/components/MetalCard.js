import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function MetalCard({ metal, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.name}>{metal.name}</Text>
      <Text>₹{metal.price}</Text>
      <Text>Updated: {metal.time}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    margin: 10,
    backgroundColor: '#eee',
    borderRadius: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

if (gold.loading) return <Text>Loading Gold...</Text>;

if (gold.error)
  return (
    <View>
      <Text>Error loading Gold</Text>
      <Button title="Retry" onPress={gold.refetch} />
    </View>
  );

return (
  <MetalCard
    metal={gold.data}
    onPress={() =>
      navigation.navigate("Details", { metal: gold.data })
    }
  />
);