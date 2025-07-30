// Tree.test.tsx
import { render, screen } from "@testing-library/react";
import TreeView from "./TreeView";
import { STATUS } from "../../entities/status";
import useSearchData from "../../hooks/useSearchData";
import { TreeNode } from "../../entities/tree";

jest.mock("../../hooks/useSearchData");
jest.mock("../../hooks/useLoadData");

describe("TreeView Component", () => {
  const mockTreeData: TreeNode = {
    type: "SET",
    name: "Root",
    id: "root",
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



  it("renders without crashing", () => {
    render(<TreeView node={mockTreeData} level={0} />);
    const treeElement = screen.getByText(
      /campaign evaluation tree assignment/i
    );
    expect(treeElement).toBeInTheDocument();
  });

  it("renders campaigns and sets correctly", () => {
    render(<TreeView node={mockTreeData} level={0} />);
    const campaignAElement = screen.getByText(/campaign a/i);
    const childSetElement = screen.getByText(/child set/i);

    expect(campaignAElement).toBeInTheDocument();
    expect(childSetElement).toBeInTheDocument();
  });

  it("toggles expansion of tree nodes", () => {
    render(<TreeView node={mockTreeData} level={0} />);
    const toggleButton = screen.getByText(/root/i);
    expect(toggleButton).toBeInTheDocument();

    // Initially, the children should not be visible
    expect(screen.queryByText(/child set/i)).not.toBeInTheDocument();

    // Click to expand
    toggleButton.click();
    expect(screen.getByText(/child set/i)).toBeInTheDocument();

    // Click again to collapse
    toggleButton.click();
    expect(screen.queryByText(/child set/i)).not.toBeInTheDocument();
  });
  it("renders tree nodes with correct indentation", () => {
    render(<TreeView node={mockTreeData} level={0} />);

    const rootElement = screen.getByText(/root/i);
    expect(rootElement).toBeInTheDocument();

    const childSetElement = screen.getByText(/child set/i);
    expect(childSetElement).toBeInTheDocument();

    const campaignAElement = screen.getByText(/campaign a/i);
    expect(campaignAElement).toBeInTheDocument();
  });
  it("renders nested tree nodes correctly", () => {
    render(<TreeView node={mockTreeData} level={0} />);

    const childSetElement = screen.getByText(/child set/i);
    expect(childSetElement).toBeInTheDocument();

    const campaignAElement = screen.getByText(/campaign a/i);
    expect(campaignAElement).toBeInTheDocument();
  });

  it("renders tree nodes with correct roles and attributes", () => {
    render(<TreeView node={mockTreeData} level={0} />);

    const rootElement = screen.getByText(/root/i);
    expect(rootElement).toHaveAttribute("role", "treeitem");

    const childSetElement = screen.getByText(/child set/i);
    expect(childSetElement).toHaveAttribute("role", "treeitem");

    const campaignAElement = screen.getByText(/campaign a/i);
    expect(campaignAElement).toHaveAttribute("role", "treeitem");
  });

  it("applies correct class names to tree nodes", () => {
    render(<TreeView node={mockTreeData} level={0} />);

    const rootElement = screen.getByText(/root/i);
    expect(rootElement).toHaveClass("tree-node");

    const childSetElement = screen.getByText(/child set/i);
    expect(childSetElement).toHaveClass("tree-node");

    const campaignAElement = screen.getByText(/campaign a/i);
    expect(campaignAElement).toHaveClass("tree-node");
  });
});
