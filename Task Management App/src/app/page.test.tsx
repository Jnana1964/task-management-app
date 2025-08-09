/**
 * @jest-environment jsdom
 */
import { render, screen } from "@testing-library/react";
import Home from "./page";

// Mock the flows
jest.mock('@/ai/flows/tasksFlow', () => ({
  getTasks: jest.fn().mockResolvedValue([]),
  createTask: jest.fn(),
  updateTask: jest.fn(),
  deleteTask: jest.fn(),
}));

jest.mock('@/ai/flows/commentsFlow', () => ({
  createComment: jest.fn(),
  deleteComment: jest.fn(),
}));

describe("Home Page", () => {
  it("should render the main heading", () => {
    render(<Home />);
    const heading = screen.getByRole("heading", {
      name: /Task Management/i,
    });
    expect(heading).toBeInTheDocument();
  });

  it('should render the "Add New Task" button', () => {
    render(<Home />);
    const button = screen.getByRole('button', { name: /Add New Task/i });
    expect(button).toBeInTheDocument();
  });
});
