import { View, FlatList } from 'react-native';
import { metals } from '../data/metals';
import MetalCard from '../components/MetalCard';
import useMetalData from "../hooks/useMetalData";

export default function HomeScreen({ navigation }) {
  return (
    <View>
      <FlatList
        data={metals}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <MetalCard
            metal={item}
            onPress={() =>
              navigation.navigate('Details', { metal: item })
            }
          />
        )}
      />
    </View>
  );
}
const [loading, setLoading] = useState(true);

useEffect(() => {
  setTimeout(() => {
    setLoading(false);
  }, 1000);
}, []);

if (loading) return <Text>Loading...</Text>;
const gold = useMetalData("Gold");
const silver = useMetalData("Silver");
const platinum = useMetalData("Platinum");
const palladium = useMetalData("Palladium");