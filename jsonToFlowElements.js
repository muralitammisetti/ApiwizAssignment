export function jsonToFlowElements(json, parentId = null, path = "$", x = 0, y = 0, nodes = [], edges = [], level = 0) {
  const gapX = 200;
  const gapY = 80;

  if (typeof json === "object" && json !== null) {
    if (Array.isArray(json)) {
      json.forEach((item, index) => {
        const nodeId = `${path}[${index}]`;
        nodes.push({
          id: nodeId,
          data: { label: `[${index}]`, path: nodeId },
          position: { x: x + index * gapX, y: y + level * gapY },
          style: { border: "1px solid green", padding: 5, backgroundColor: "#d0f0c0" },
        });
        if (parentId) edges.push({ id: `${parentId}-${nodeId}`, source: parentId, target: nodeId });
        jsonToFlowElements(item, nodeId, nodeId, x + index * gapX, y + gapY, nodes, edges, level + 1);
      });
    } else {
      Object.entries(json).forEach(([key, value], index) => {
        const nodeId = `${path}.${key}`;
        nodes.push({
          id: nodeId,
          data: { label: key, path: nodeId },
          position: { x: x + index * gapX, y: y + level * gapY },
          style: { border: "1px solid blue", padding: 5, backgroundColor: "#c0d4f0" },
        });
        if (parentId) edges.push({ id: `${parentId}-${nodeId}`, source: parentId, target: nodeId });
        jsonToFlowElements(value, nodeId, nodeId, x + index * gapX, y + gapY, nodes, edges, level + 1);
      });
    }
  } else {
    const nodeId = `${path}`;
    nodes.push({
      id: nodeId,
      data: { label: `${json}`, path: nodeId },
      position: { x, y },
      style: { border: "1px solid orange", padding: 5, backgroundColor: "#ffe0b3" },
    });
    if (parentId) edges.push({ id: `${parentId}-${nodeId}`, source: parentId, target: nodeId });
  }

  return { nodes, edges };
}
