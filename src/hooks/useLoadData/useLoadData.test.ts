import { waitFor, renderHook } from "@testing-library/react";
import useLoadData from "./useLoadData";
import { mockTreeData } from "../../fixtures/mockTreeData";
import api from "../../api/getData";

describe("useLoadData Hook", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });
  it("should return initial state", () => {
    const { result } = renderHook(useLoadData);
    const { status, treeData } = result.current;

    expect(status).toBe("LOADING");
    expect(treeData).toBeNull();
  });

  it("should load data successfully", async () => {
    jest.spyOn(api, "getApiData").mockResolvedValue({
      set: mockTreeData,
      id: 1,
    });

    const { result } = renderHook(useLoadData);

    await waitFor(() => {
      const { status } = result.current;
      expect(status).toBe("SUCCESS");
    });

    await waitFor(() => {
      const { treeData } = result.current;
      expect(treeData).toEqual(mockTreeData);
    });
  });

  it("should handle error during data loading", async () => {
    jest.spyOn(api, "getApiData").mockRejectedValue(new Error("Network Error"));

    const { result } = renderHook(useLoadData);

    await waitFor(() => {
      const { status } = result.current;
      expect(status).toBe("ERROR");
    });

    await waitFor(() => {
      const { treeData } = result.current;
      expect(treeData).toBeNull();
    });
  });
});
