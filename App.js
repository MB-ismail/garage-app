// App.js
import React, { useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import CarForm from "./components/CarForm";
import CarItem from "./components/CarItem";
import { cars as carsData, getNextId } from "./data/carsData";

export default function App() {
  const [cars, setCars] = useState(carsData);

  const addCar = (newCar) => {
    const carWithId = { id: getNextId(), ...newCar };
    setCars([...cars, carWithId]);
  };

  const deleteCar = (id) => {
    setCars(cars.filter((c) => c.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚘 Garage - Gestion des voitures</Text>

      <CarForm onAdd={addCar} />

      <FlatList
        data={cars}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <CarItem car={item} onDelete={deleteCar} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
});
