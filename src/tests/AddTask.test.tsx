import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, beforeEach, describe, it, expect } from "vitest";
import AddTask from "../components/AddTask";
import * as utils from "../utils"; // for formatDate
import { toast } from "react-toastify";

vi.mock("react-toastify", () => ({
  toast: vi.fn(),
}));

describe("AddTask Component", () => {
  const addNewTask = vi.fn();
  const formatDateSpy = vi
    .spyOn(utils, "formatDate")
    .mockReturnValue("10/15/2025, 12:00 PM");

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders correctly", () => {
    render(<AddTask addNewTask={addNewTask} />);
    expect(screen.getByText("Add Task")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /new/i })).toBeInTheDocument();
  });

  it("opens modal when 'New' button is clicked", async () => {
    render(<AddTask addNewTask={addNewTask} />);
    const user = userEvent.setup();
    const newButton = screen.getByRole("button", { name: /new/i });
    await user.click(newButton);
    expect(screen.getByRole("textbox", { name: /title/i })).toBeInTheDocument();
    expect(
      screen.getByRole("combobox", { name: /project status/i })
    ).toBeInTheDocument();
  });

  it("updates title and status state via modal inputs", async () => {
    render(<AddTask addNewTask={addNewTask} />);
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: /new/i }));

    const titleInput = screen.getByRole("textbox", { name: /title/i });
    await user.type(titleInput, "My New Task");
    expect(titleInput).toHaveValue("My New Task");

    const statusSelect = screen.getByRole("combobox", {
      name: /project status/i,
    });
    await user.selectOptions(statusSelect, "true");
    expect(statusSelect).toHaveValue("true");
  });

  it("calls addNewTask and toast when Add is clicked", async () => {
    render(<AddTask addNewTask={addNewTask} />);
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: /new/i }));

    const titleInput = screen.getByRole("textbox", { name: /title/i });
    await user.type(titleInput, "My Task");

    const addButton = screen.getByRole("button", { name: /add/i });
    await user.click(addButton);

    expect(addNewTask).toHaveBeenCalled();
    const addedTask = addNewTask.mock.calls[0][0];
    expect(addedTask).toMatchObject({
      title: "My Task",
      status: false,
      date: "10/15/2025, 12:00 PM",
    });

    expect(typeof addedTask.id).toBe("string");
    expect(toast).toHaveBeenCalledWith("New task is added !");
  });

  it("resets title and closes modal after adding", async () => {
    render(<AddTask addNewTask={addNewTask} />);
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: /new/i }));

    const titleInput = screen.getByRole("textbox", { name: /title/i });
    await user.type(titleInput, "Reset Task");

    await user.click(screen.getByRole("button", { name: /add/i }));
    expect(
      screen.queryByRole("textbox", { name: /title/i })
    ).not.toBeInTheDocument();
  });

  it("matches snapshot", () => {
    const { asFragment } = render(<AddTask addNewTask={addNewTask} />);
    expect(asFragment()).toMatchSnapshot();
  });
});
