// useSearchData.test.ts

import { render, screen, renderHook, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import useSearchData from "./useSearchData";
import { mockTreeData } from "../../fixtures/mockTreeData";
import useLoadData from "../useLoadData/useLoadData";

describe("useSearchData Hook", () => {
  it("should return initial state", () => {
    const { result } = renderHook(useSearchData);
    const { searchValue, filteredData, status } = result.current;

    expect(searchValue).toBe("");
    expect(filteredData).toEqual(null);
    expect(status).toBe("LOADING");
  });
});
