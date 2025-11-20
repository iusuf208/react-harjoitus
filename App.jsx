import * as React from "react";
import Tervehdys from "./Tervehdys";
import OpiskelijaTiedot from "./OpiskelijaTiedot";

function App() {
  return (
    <div>
      <Tervehdys nimi="Abdul-Malik" />
      <OpiskelijaTiedot />
    </div>
  );
}

export default App;

