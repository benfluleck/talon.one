import { TreeNode } from "../entities/tree";

export const attachTreeNodesToIds = (node: TreeNode, path = "1"): TreeNode => {
  node.id = path;

  if (node.elements) {
    node.elements.map((element, index) => {
      const newPath = `${node.id}.${index + 1}`;

      return attachTreeNodesToIds(element, newPath);
    });
  }

  return node;
};

export const filterTreeByName = (
  node: TreeNode,
  query: string
): TreeNode | null => {
  const match = node.name.toLowerCase().includes(query.toLowerCase());

  if (node.elements) {
    const filteredChildren = node.elements
      .map((child) => filterTreeByName(child, query))
      .filter((child): child is TreeNode => child !== null);

    if (match || filteredChildren.length > 0) {
      return { ...node, elements: filteredChildren };
    }

    return null;
  }

  return match ? node : null;
};
