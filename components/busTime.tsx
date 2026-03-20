import { StyleSheet, View, Text, Pressable } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import Feather from "@expo/vector-icons/Feather";
type Props = {
  label: string;
  theme?: "primary";
  onPress?: () => void;
};

export default function BusTime() {
  return (
    <View style={styles.container}>
      <View style={styles.Abuttons}>
        <Pressable style={styles.busTimeButton}>
          <Text style={styles.buttonText}>A1 </Text>
          <View style={styles.timeContainer}>
            <Feather name="clock" size={18} color="#1A3263" />
            <Text style={styles.buttonText}>7 dk</Text>
          </View>
        </Pressable>
      </View>

      <View style={styles.Abuttons}>
        <Pressable style={styles.busTimeButton}>
          <Text style={styles.buttonText}>A2</Text>
          <View style={styles.timeContainer}>
            <Feather name="clock" size={18} color="#1A3263" />
            <Text style={styles.buttonText}>7 dk</Text>
          </View>
        </Pressable>
      </View>

      <View style={styles.Abuttons}>
        <Pressable style={styles.busTimeButton}>
          <Text style={styles.buttonText}>A3</Text>
          <View style={styles.timeContainer}>
            <Feather name="clock" size={18} color="#1A3263" />
            <Text style={styles.buttonText}>7 dk</Text>
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "flex-start",
    justifyContent: "flex-start",
  },
  busTimeButton: {
    borderRadius: 2,
    width: "100%",
    height: 40,
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    paddingHorizontal: 10,
    backgroundColor: "#FEF3E2",
  },
  buttonText: {
    color: "#1A3263",
    fontSize: 16,
  },
  Abuttons: {
    paddingBottom: 10,
  },
  timeContainer: {
    paddingLeft: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
});
