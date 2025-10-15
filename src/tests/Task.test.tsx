import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, describe, it, expect } from "vitest";
import Task from "../components/Task";

const mockTask = {
  id: "1",
  title: "Test Task",
  status: false,
  date: "10/15/2025, 12:00 PM",
};

describe("Task Component", () => {
  const removeTask = vi.fn();
  const handleCheckTask = vi.fn();
  const updateTask = vi.fn();

  it("renders task title and date correctly", () => {
    render(
      <Task
        task={mockTask}
        removeTask={removeTask}
        handleCheckTask={handleCheckTask}
        updateTask={updateTask}
      />
    );
    expect(screen.getByText("Test Task")).toBeInTheDocument();
    expect(screen.getByText("10/15/2025, 12:00 PM")).toBeInTheDocument();
  });

  it("calls removeTask when trash icon is clicked", async () => {
    render(
      <Task
        task={mockTask}
        removeTask={removeTask}
        handleCheckTask={handleCheckTask}
        updateTask={updateTask}
      />
    );
    const user = userEvent.setup();
    const trashButton = screen.getByRole("button", { name: /delete task/i });
    await user.click(trashButton);
    expect(removeTask).toHaveBeenCalledWith("1");
  });

  it("calls handleCheckTask when checkbox is clicked", async () => {
    render(
      <Task
        task={mockTask}
        removeTask={removeTask}
        handleCheckTask={handleCheckTask}
        updateTask={updateTask}
      />
    );
    const user = userEvent.setup();
    const checkbox = screen.getByRole("checkbox");
    await user.click(checkbox);
    expect(handleCheckTask).toHaveBeenCalledWith(mockTask);
  });

  it("opens modal when edit (pencil) icon is clicked", async () => {
    render(
      <Task
        task={mockTask}
        removeTask={removeTask}
        handleCheckTask={handleCheckTask}
        updateTask={updateTask}
      />
    );
    const user = userEvent.setup();
    const pencilIcon = screen.getByRole("button", { name: /edit task/i });
    await user.click(pencilIcon);
    expect(
      await screen.findByText(/update a current task/i)
    ).toBeInTheDocument();
  });
  it("render correctly to match snapshot !", () => {
    render(
      <Task
        task={mockTask}
        removeTask={removeTask}
        handleCheckTask={handleCheckTask}
        updateTask={updateTask}
      />
    );
    const { asFragment } = render(
      <Task
        task={mockTask}
        removeTask={removeTask}
        handleCheckTask={handleCheckTask}
        updateTask={updateTask}
      />
    );
    expect(asFragment()).toMatchSnapshot();
  });
});
