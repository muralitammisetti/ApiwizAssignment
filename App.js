import React, { useState } from "react";
import "./App.css";
import TreeView from "./components/TreeView";
import JsonInput from "./components/JsonInput";

function App() {
  const [jsonData, setJsonData] = useState({});

  return (
    <div className="App">
      <h1>JSON Tree Visualizer</h1>
      <JsonInput setJsonData={setJsonData} />
      <TreeView jsonData={jsonData} />
    </div>
  );
}

export default App;
