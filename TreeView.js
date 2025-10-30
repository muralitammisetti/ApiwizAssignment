import React, { useState, useEffect } from "react";
import ReactFlow, { Background, Controls, MiniMap, useNodesState, useEdgesState, ReactFlowProvider, useReactFlow } from "reactflow";
import "reactflow/dist/style.css";
import { jsonToFlowElements } from "../utils/jsonToFlowElements";
import jp from "jsonpath";

export default function TreeView({ jsonData }) {
  return (
    <ReactFlowProvider>
      <Tree jsonData={jsonData} />
    </ReactFlowProvider>
  );
}

function Tree({ jsonData }) {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [searchInput, setSearchInput] = useState("");
  const { setViewport } = useReactFlow();

  useEffect(() => {
    const { nodes: n, edges: e } = jsonToFlowElements(jsonData);
    setNodes(n);
    setEdges(e);
  }, [jsonData]);

  const handleSearch = () => {
    if (!searchInput) return;

    try {
      const matches = jp.paths(jsonData, searchInput);
      if (matches.length === 0) {
        alert("No match found");
        return;
      }

      setNodes((nds) =>
        nds.map((node) => {
          const nodePathStr = node.data.path;
          if (matches.some((m) => m.join(".") === nodePathStr)) {
            // Pan to node if position exists
            if (node.position) {
              setTimeout(() => {
                setViewport({
                  x: node.position.x - 200,
                  y: node.position.y - 100,
                  zoom: 1.5,
                });
              }, 100);
            }

            return {
              ...node,
              style: {
                ...node.style,
                backgroundColor: "#ffeb3b",
                border: "2px solid red",
                color: "#000",
              },
            };
          }

          return {
            ...node,
            style: {
              ...node.style,
              backgroundColor: node.style.backgroundColor || "#fff",
              border: node.style.border || "1px solid #888",
              color: "#000",
            },
          };
        })
      );
    } catch (err) {
      alert("Invalid JSONPath");
    }
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Search JSONPath e.g. $.user.address.city"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          style={{ width: "300px", padding: "5px" }}
        />
        <button onClick={handleSearch} style={{ marginLeft: "5px" }}>
          Search
        </button>
      </div>

      <div style={{ height: "600px", width: "100%", background: "#f8fafc" }}>
        <ReactFlow nodes={nodes} edges={edges} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} fitView>
          <MiniMap />
          <Controls />
          <Background />
        </ReactFlow>
      </div>
    </div>
  );
}
