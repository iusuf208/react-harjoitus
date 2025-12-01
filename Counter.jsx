import { useState } from "react";
import Naytto from "./Naytto";
import KasvatusNappi from "./KasvatusNappi";
import VahennysNappi from "./VahennysNappi.jsx";
import NollausNappi from "./NollausNappi";
import TuplaKasvatus from "./TuplaKasvatus";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Counter</h2>

      <Naytto count={count} />

      <KasvatusNappi onClick={() => setCount(count + 1)} />
      <VahennysNappi onClick={() => setCount(count - 1)} />
      <NollausNappi onClick={() => setCount(0)} />
      <TuplaKasvatus onClick={() => setCount(count + 2)} />
    </div>
  );
}
