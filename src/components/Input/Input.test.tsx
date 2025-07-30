// Input.test.tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Input from "./Input";        

describe("Input Component", () => {
  const mockOnChange = jest.fn();

  it("renders without crashing", () => {
    render(
      <Input
        value=""
        placeholder="Search..."
        onChange={mockOnChange}
      />
    );
    const inputElement = screen.getByPlaceholderText(/search.../i);
    expect(inputElement).toBeInTheDocument();
  });

  it("calls onChange when input value changes", async () => {
    render(
      <Input
        value=""
        placeholder="Search..."
        onChange={mockOnChange}
      />
    );
    const inputElement = screen.getByPlaceholderText(/search.../i);
    await userEvent.type(inputElement, "test");
    expect(mockOnChange).toHaveBeenCalledTimes(4); // 'test' has 4 characters
  });

  it("displays the correct placeholder text", () => {
    render(
      <Input
        value=""
        placeholder="Search..."
        onChange={mockOnChange}
      />
    );
    const inputElement = screen.getByPlaceholderText(/search.../i);
    expect(inputElement).toHaveAttribute("placeholder", "Search...");
  });
});
