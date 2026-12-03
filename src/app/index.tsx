import { Text, View, StyleSheet } from "react-native";
import Home  from '../components/Home'

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Shopping List</Text>
      <Home/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
