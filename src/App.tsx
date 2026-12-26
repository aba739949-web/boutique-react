import { Entete } from "./components/Entete.tsx";
import { Catalogue } from "./components/Catalogue.tsx";   // ← ligne 1 à changer
import { catalogue } from "./catalogue.ts";

function App() {
  return (
    <>
      <Entete nombreArticles={0} />
      <Catalogue produits={catalogue} />                 {/* ← ligne 2 à changer */}
    </>
  );
}

export default App;