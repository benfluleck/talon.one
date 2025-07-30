export type TreeNode = {
  type: "SET" | "CAMPAIGN";
  id?: string;
  name: string;
  groupId?: number;
  campaignId?: number;
  elements?: Array<TreeNode>;
};

export type Tree = {
  id: number;
  set: TreeNode;
};
