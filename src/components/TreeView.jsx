// src/components/TreeView.jsx
import TreeNode from "./TreeNode";

export default function TreeView({ data }) {
  return (
    <div className="space-y-2">
      {data.map((item, idx) => (
        <TreeNode key={idx} label={item.name} value={item} />
      ))}
    </div>
  );
}
