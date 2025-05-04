import TreeView from "./components/TreeView";
import data from "./data/primitives.json";

function App() {
  return (
    <div className="p-4 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Cryptography Lookup</h1>
      <TreeView data={data} />
    </div>
  );
}

export default App;
