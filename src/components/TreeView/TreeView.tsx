import { FC, useState } from "react";
import { TreeNode } from "../../entities/tree";

type TreeViewProps = {
  node: TreeNode;
  foundNode?: TreeNode;
  level?: number;
};

const TreeView: FC<TreeViewProps> = ({ node, foundNode, level = 0 }) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const { id, type, name, elements } = node;

  const isSet = type === "SET";
  const hasChildren = elements && elements.length > 0;

  if (!node) return null;

  return (
    <dl style={{ marginLeft: `${level * 10}px` }} data-testid="tree-view">
      <button
        onClick={() => hasChildren && setIsExpanded(!isExpanded)}
        className={`p-2 my-0.5 w-full text-left cursor-pointer rounded-sm ${
          isSet
            ? "bg-cyan-100 border border-teal-600 "
            : "bg-yellow-100 border border-yellow-700"
        }`}
      >
        {hasChildren && (!isExpanded ? "▼" : "▶")}
        <strong> {name}</strong>
        {node.id && <span> {id}</span>}
      </button>
      <dt>
        {!isExpanded &&
          hasChildren &&
          node.elements?.map((child) => (
            <TreeView
              key={child.id}
              node={child}
              foundNode={foundNode}
              level={level + 1}
            />
          ))}
      </dt>
    </dl>
  );
};

export default TreeView;
