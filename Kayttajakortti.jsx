import Tervehdys from "./Tervehdys";
import Infolista from "./Infolista";

export default function Kayttajakortti({ nimi, lista }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "16px", width: "250px" }}>
      <Tervehdys nimi={nimi} />
      <Infolista taulukko={lista} />
    </div>
  );
}
