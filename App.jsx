import Kayttajakortti from "./Kayttajakortti";
import Counter from "./Counter";

export default function App() {
  const tiedot = ["React", "JavaScript", "CSS"];

  return (
    <div>
      <h1>Käyttäjäkortti</h1>
      <Kayttajakortti nimi="Ville" lista={tiedot} />

      <h1>Counter-tehtävä</h1>
      <Counter />
    </div>
  );
}
