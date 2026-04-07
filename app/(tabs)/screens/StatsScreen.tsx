import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function StatsScreen() {
  const data = [80, 75, 50, 30, 90, 60, 85];
  const days = ["M", "T", "W", "T", "F", "S", "S"];

  const habits = [
    { name: "Drink more water", done: false },
    { name: "Workout", done: true },
    { name: "Read everyday", done: true },
    { name: "Walk", done: true },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Statistics</Text>

      <Text style={styles.month}>April, 2026</Text>

      <View style={styles.chartContainer}>
        {data.map((value, index) => (
          <View key={index} style={styles.barWrapper}>
            <View style={styles.barBackground}>
              <View style={[styles.barFill, { height: `${value}%` }]} />
            </View>

            <Text style={styles.day}>{days[index]}</Text>
          </View>
        ))}
      </View>

      <View style={styles.habitsCard}>
        <Text style={styles.habitsTitle}>Habits Completed</Text>

        {habits.map((habit, index) => (
          <View key={index} style={styles.habitRow}>
            <Text style={styles.circle}>{habit.done ? "✓" : "○"}</Text>
            <Text>{habit.name}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F5F5F5",
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
  },

  month: {
    marginVertical: 10,
    color: "#555",
  },

  chartContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    backgroundColor: "#D1C4E9",
    padding: 15,
    borderRadius: 15,
    height: 180,
  },

  barWrapper: {
    alignItems: "center",
  },

  barBackground: {
    width: 14,
    height: 120,
    backgroundColor: "#EEE",
    borderRadius: 10,
    justifyContent: "flex-end",
    overflow: "hidden",
  },

  barFill: {
    width: "100%",
    backgroundColor: "#6A1B9A",
    borderRadius: 10,
  },

  day: {
    marginTop: 5,
    fontSize: 10,
    color: "#555",
  },

  habitsCard: {
    marginTop: 20,
    backgroundColor: "#D1C4E9",
    borderRadius: 15,
    padding: 15,
  },

  habitsTitle: {
    fontWeight: "bold",
    marginBottom: 10,
  },

  habitRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 6,
  },

  circle: {
    marginRight: 10,
    fontSize: 16,
  },
});
