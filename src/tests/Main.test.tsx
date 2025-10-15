import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, describe, it, expect, beforeEach } from "vitest";
import Main from "../components/Main";
import * as toastify from "react-toastify";
import * as utils from "../utils";

vi.mock("react-toastify", () => ({
  toast: vi.fn(),
  ToastContainer: ({ children }: any) => <div>{children}</div>,
}));

vi.spyOn(utils, "formatDate").mockReturnValue("10/15/2025, 12:00 PM");

describe("Main Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the main heading and description", () => {
    render(<Main />);
    expect(screen.getByText("Todo App List")).toBeInTheDocument();
    expect(
      screen.getByText(/This is a modern To-Do application/i)
    ).toBeInTheDocument();
  });

  it("renders initial tasks", () => {
    render(<Main />);
    expect(screen.getByText("Finish React project")).toBeInTheDocument();
    expect(screen.getByText("1:45 PM, 09/21/2025")).toBeInTheDocument();
  });

  it("adds a new task using AddTask", async () => {
    render(<Main />);
    const user = userEvent.setup();

    // open AddTask modal
    await user.click(screen.getByRole("button", { name: /new/i }));

    const titleInput = screen.getByRole("textbox", { name: /title/i });
    await user.type(titleInput, "New Task");

    const addButton = screen.getByRole("button", { name: /add/i });
    await user.click(addButton);

    expect(screen.getByText("New Task")).toBeInTheDocument();
    expect(screen.getByText("10/15/2025, 12:00 PM")).toBeInTheDocument();
    expect(toastify.toast).toHaveBeenCalledWith("New task is added !");
  });

  it("removes a task", async () => {
    render(<Main />);
    const user = userEvent.setup();

    const deleteButton = screen.getAllByRole("button", {
      name: /delete task/i,
    })[0];
    await user.click(deleteButton);

    expect(screen.queryByText("Finish React project")).not.toBeInTheDocument();
  });

  it("checks/unchecks a task", async () => {
    render(<Main />);
    const user = userEvent.setup();

    const checkbox = screen.getByRole("checkbox");
    await user.click(checkbox);
    expect(checkbox).toBeChecked();

    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });

  it("updates a task", async () => {
    render(<Main />);
    const user = userEvent.setup();

    // open modal for first task
    const editButton = screen.getAllByRole("button", { name: /edit task/i })[0];
    await user.click(editButton);

    const titleInput = screen.getByRole("textbox", { name: /title/i });
    await user.clear(titleInput);
    await user.type(titleInput, "Updated Task");

    const statusSelect = screen.getByRole("combobox", {
      name: /project status/i,
    });
    await user.selectOptions(statusSelect, "true");

    const updateButton = screen.getByRole("button", { name: /update/i });
    await user.click(updateButton);

    expect(screen.getByText("Updated Task")).toBeInTheDocument();
    const updatedCheckbox = screen.getByRole("checkbox");
    expect(updatedCheckbox).toBeChecked();
  });

  it("matches snapshot", () => {
    const { asFragment } = render(<Main />);
    expect(asFragment()).toMatchSnapshot();
  });
});
