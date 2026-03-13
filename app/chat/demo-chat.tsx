import { StyleSheet, Text, View } from "react-native";

export default function DemoChat() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Demo Chat</Text>
      <Text style={styles.body}>Chat UI goes here.</Text>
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
