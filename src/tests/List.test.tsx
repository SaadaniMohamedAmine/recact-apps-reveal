import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, describe, it, beforeEach, expect } from "vitest";
import List from "../components/List";
import { Task as TaskType, ListProps } from "../types";

// Mock data
const mockTasks: TaskType[] = [
  { id: "1", title: "Task One", status: false, date: "10/15/2025, 12:00 PM" },
  { id: "2", title: "Task Two", status: true, date: "10/16/2025, 01:00 PM" },
];

describe("List Component", () => {
  const removeTask = vi.fn();
  const handleCheckTask = vi.fn();
  const updateTask = vi.fn();

  const baseProps: ListProps = {
    tasks: mockTasks,
    removeTask,
    handleCheckTask,
    updateTask,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders a list of tasks correctly", () => {
    render(<List {...baseProps} />);
    mockTasks.forEach((task) => {
      expect(screen.getByText(task.title)).toBeInTheDocument();
      expect(screen.getByText(task.date)).toBeInTheDocument();
    });
  });

  it("renders fallback message when there are no tasks", () => {
    render(
      <List
        tasks={[]}
        removeTask={removeTask}
        handleCheckTask={handleCheckTask}
        updateTask={updateTask}
      />
    );
    expect(screen.getByText(/No Tasks here/i)).toBeInTheDocument();
  });

  it("passes correct props to each Task component", () => {
    render(<List {...baseProps} />);
    const taskElements = screen.getAllByText(/Task/);
    expect(taskElements.length).toBe(mockTasks.length);
  });

  it("allows interactions through Task callbacks", async () => {
    render(<List {...baseProps} />);
    const user = userEvent.setup();

    // simulate checking first task checkbox via Task (integration test)
    const firstCheckbox = screen.getAllByRole("checkbox")[0];
    await user.click(firstCheckbox);
    expect(handleCheckTask).toHaveBeenCalledWith(mockTasks[0]);

    // simulate removing first task via Task
    const firstDeleteButton = screen.getAllByRole("button", {
      name: /delete task/i,
    })[0];
    await user.click(firstDeleteButton);
    expect(removeTask).toHaveBeenCalledWith(mockTasks[0].id);
  });

  it("matches snapshot", () => {
    const { asFragment } = render(<List {...baseProps} />);
    expect(asFragment()).toMatchSnapshot();
  });
});
