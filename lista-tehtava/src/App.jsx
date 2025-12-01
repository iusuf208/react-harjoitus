import Infolista from "../../Infolista";

export default function App() {
  const tiedot = ["React", "JavaScript", "CSS"];

  return (
    <div>
      <h1>Infolista</h1>
      <Infolista taulukko={tiedot} />
    </div>
  );
}
