import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders assignment heading", () => {
  render(<App />);
  const headingElement = screen.getByText(/campaign evaluation tree$/i);
  expect(headingElement).toBeInTheDocument();
});

test("renders search input", () => {
  render(<App />);
  const inputElement = screen.getByPlaceholderText(/search by name.../i);
  expect(inputElement).toBeInTheDocument();
});

test("renders no results found when filteredData is null", () => {
  render(<App />);
  const noResultsElement = screen.getByText(/no results found/i);
  expect(noResultsElement).toBeInTheDocument();
});

test("renders loader when status is loading", () => {
  render(<App />);
  const loaderElement = screen.getByTestId("loader");
  expect(loaderElement).toBeInTheDocument();
});

test("renders tree view when filteredData is available", async () => {
  const useSearchDataSpy = jest.requireActual("./hooks/useSearchData/useSearchData");
  jest.spyOn(useSearchDataSpy, "default").mockReturnValue({
    searchValue: "",
    filteredData: {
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
    },
    status: "SUCCESS",
    handleChange: jest.fn(),
  });

  render(<App />);

  const treeViewElement = screen.getByText(
    /campaign evaluation tree assignment/i
  );
  expect(treeViewElement).toBeInTheDocument();
  const campaignElement = screen.getByText(/campaign a/i);
  expect(campaignElement).toBeInTheDocument();
  const childSetElement = screen.getByText(/child set/i);
  expect(childSetElement).toBeInTheDocument();
});
