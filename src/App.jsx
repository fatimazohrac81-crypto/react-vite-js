import { useState, useMemo } from "react";
import "./App.css";

function App() {
  // Liste des nombres
  const nombres = [10, 20, 30, 40, 50, 60];

  // État du champ de recherche
  const [recherche, setRecherche] = useState("");

  // Filtrage mémorisé
  const nombresFiltres = useMemo(() => {
    console.log("Filtrage en cours...");

    return nombres.filter((nombre) => nombre.toString().includes(recherche));
  }, [recherche]);

  // Calcul de la somme
  const somme = useMemo(() => {
    console.log("Calcul de la somme...");

    return nombresFiltres.reduce((total, nombre) => {
      return total + nombre;
    }, 0);
  }, [nombresFiltres]);

  // Calcul de la moyenne
  const moyenne = useMemo(() => {
    console.log("Calcul de la moyenne...");

    if (nombresFiltres.length === 0) {
      return 0;
    }

    return somme / nombresFiltres.length;
  }, [somme, nombresFiltres]);

  return (
    <div className="container">
      <h1>Calculs avec useMemo</h1>

      <input
        type="text"
        placeholder="Rechercher un nombre..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      <h2>Liste des nombres filtrés :</h2>

      <ul>
        {nombresFiltres.map((nombre, index) => (
          <li key={index}>{nombre}</li>
        ))}
      </ul>

      <h2>Somme : {somme}</h2>

      <h2>Moyenne : {moyenne}</h2>
    </div>
  );
}

export default App;
