// components/CarForm.js
import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";

export default function CarForm({ onAdd }) {
  const [marque, setMarque] = useState("");
  const [modele, setModele] = useState("");
  const [annee, setAnnee] = useState("");

  const handleSubmit = () => {
    if (!marque || !modele || !annee) return;
    onAdd({ marque, modele, annee: parseInt(annee) });
    setMarque("");
    setModele("");
    setAnnee("");
  };

  return (
    <View style={styles.form}>
      <TextInput
        placeholder="Marque"
        style={styles.input}
        value={marque}
        onChangeText={setMarque}
      />
      <TextInput
        placeholder="Modèle"
        style={styles.input}
        value={modele}
        onChangeText={setModele}
      />
      <TextInput
        placeholder="Année"
        style={styles.input}
        value={annee}
        keyboardType="numeric"
        onChangeText={setAnnee}
      />
      <Button title="Ajouter" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    marginVertical: 10,
    padding: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    padding: 8,
    marginVertical: 5,
  },
});
