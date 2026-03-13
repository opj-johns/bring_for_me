import { StyleSheet, Text, View } from "react-native";

export default function DemoRequest() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Demo Request</Text>
      <Text style={styles.body}>
        This is a boilerplate template for the Demo Request component.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 12,
  },
  body: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
});
