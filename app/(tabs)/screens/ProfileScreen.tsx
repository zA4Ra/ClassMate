import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function ProfileScreen() {
  const [isEnabled, setIsEnabled] = useState(false);
  const toggleSwitch = () => setIsEnabled((prev) => !prev);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={require("../../../assets/images/pfp.jpg")}
        style={styles.profileImage}
      />

      <Text style={styles.username}>@sophia</Text>
      <Text style={styles.email}>sophia7890@gmail.com</Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Change Name</Text>
        <Ionicons name="chevron-forward" size={20} color="purple" />
      </TouchableOpacity>

      <View style={styles.card}>
        <View style={styles.toggleRow}>
          <Text style={styles.toggleLabel}>Enable Dark Mode</Text>
          <Switch
            trackColor={{ false: "#767577", true: "#7B61FF" }}
            thumbColor={isEnabled ? "#fff" : "#f4f3f4"}
            ios_backgroundColor="#3e3e3e"
            onValueChange={toggleSwitch}
            value={isEnabled}
          />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.item}>Contact Us</Text>
        <Text style={styles.item}>About App</Text>
        <Text style={styles.item}>Settings</Text>
      </View>

      <TouchableOpacity style={styles.logoutButton}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    padding: 20,
    backgroundColor: "#F6F4FF",
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginTop: 10,
  },
  username: {
    fontSize: 18,
    marginTop: 10,
    fontWeight: "bold",
  },
  email: {
    color: "gray",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#B39DDB",
    padding: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    width: "80%",
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  buttonText: {
    color: "black",
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    elevation: 3, // shadow for Android
  },
  toggleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  toggleLabel: {
    fontSize: 16,
    color: "#333",
  },
  item: {
    fontSize: 16,
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: "#ccc",
  },
  logoutButton: {
    marginTop: 20,
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 10,
    elevation: 2,
  },
  logoutText: {
    color: "red",
    fontWeight: "bold",
    fontSize: 16,
  },
});
