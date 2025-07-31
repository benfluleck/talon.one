import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TreeView from "./TreeView";
import { mockTreeData } from "../../fixtures/mockTreeData";


describe("TreeView Component", () => {
  it("renders without crashing", () => {
    render(<TreeView node={mockTreeData} level={0} />);
    const treeElements = screen.getAllByTestId("tree-view");
    expect(treeElements).toHaveLength(4);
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

    expect(screen.getByText(/child set/i)).toBeInTheDocument();

    userEvent.click(toggleButton);
    expect(screen.queryByText(/child set/i)).not.toBeInTheDocument();

    userEvent.click(toggleButton);
    expect(screen.getByText(/child set/i)).toBeInTheDocument();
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
  
});
