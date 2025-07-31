import { Tree, TreeNode } from "../entities/tree";

export const mockTreeData: TreeNode = {
  type: "SET",
  name: "Root",
  id: "12",
  elements: [
    {
      id: "1",
      type: "SET",
      name: "Child Set",
      elements: [
        { id: "1", type: "CAMPAIGN", name: "Campaign A", campaignId: 1 },
      ],
    },
    { id: "2", type: "CAMPAIGN", name: "Campaign B", campaignId: 2 },
  ],
};

export const mockTree: Tree = {
  id: 1,
  set: mockTreeData,
  
};
