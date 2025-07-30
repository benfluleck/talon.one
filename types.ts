type Tree = {
  id: number
  set: TreeNode
}



type TreeNode = {
  type: "SET" | "CAMPAIGN"
  name: string
  groupId?: number
  elements?: Array<TreeNode>
}




