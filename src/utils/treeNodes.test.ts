import { filterTreeByName, attachTreeNodesToIds } from "./treeNodes";
import { mockTreeData } from "../fixtures/mockTreeData";

describe("Tree Nodes Utilities", () => {
  describe("attachTreeNodesToIds", () => {
    it("should attach unique IDs to tree nodes", () => {
      const result = attachTreeNodesToIds(mockTreeData);
      expect(result.id).toBe("1");
      expect(result.elements && result.elements[1]?.id).toBe("1.2");
    });

    it("should recursively attach IDs to all child nodes", () => {
      const result = attachTreeNodesToIds(mockTreeData);
      expect(result.elements?.[0].elements?.[0].id).toBe("1.1.1");
      expect(result.elements?.[1].id).toBe("1.2");
    });
  });

  describe("filterTreeByName", () => {
    it("should return nodes that match the search query", () => {
      const query = "Campaign A";
      const result = filterTreeByName(mockTreeData, query);
      expect(result).toEqual({
        ...mockTreeData,
        elements: [
          {
            id: "1.1",
            type: "SET",
            name: "Child Set",
            elements: [
              {
                id: "1.1.1",
                type: "CAMPAIGN",
                name: "Campaign A",
                campaignId: 1,
              },
            ],
          },
        ],
      });
    });

    it("should return null if no nodes match the search query", () => {
      const query = "Nonexistent Campaign";
      const result = filterTreeByName(mockTreeData, query);
      expect(result).toBeNull();
    });
  });
});
