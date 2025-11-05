// data/carsData.js

export let cars = [
  { id: 1, marque: "Toyota", modele: "Corolla", annee: 2020 },
  { id: 2, marque: "Peugeot", modele: "208", annee: 2021 },
];

// fonction pour générer un ID unique
export const getNextId = () => {
  return cars.length > 0 ? Math.max(...cars.map(c => c.id)) + 1 : 1;
};
