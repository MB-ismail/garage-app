// components/CarItem.js
import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function CarItem({ car, onDelete }) {
  return (
    <View style={styles.card}>
      <Text style={styles.text}>🚗 {car.marque} {car.modele} ({car.annee})</Text>
      <Button title="Supprimer" color="red" onPress={() => onDelete(car.id)} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 10,
    marginVertical: 8,
    backgroundColor: "#eee",
    borderRadius: 10,
  },
  text: {
    fontSize: 16,
    marginBottom: 5,
  },
});
