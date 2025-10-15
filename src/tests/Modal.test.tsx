import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, describe, beforeEach, expect, it } from "vitest";
import Modal from "../components/Modal";
import type { ModalProps } from "../types";

describe("Modal Component", () => {
  const setIsOpen = vi.fn();
  const handleChangeTitle = vi.fn();
  const handleChangeStatus = vi.fn();
  const handlerAction = vi.fn();

  const baseProps: ModalProps = {
    type: "create",
    isOpen: true,
    setIsOpen,
    title: "",
    handleChangeTitle,
    status: false,
    handleChangeStatus,
    handlerAction,
    task: {
      id: "1",
      title: "Test Task",
      status: false,
      date: "10/15/2025, 12:00 PM",
    },
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders correctly in create mode", () => {
    render(<Modal {...baseProps} />);
    expect(screen.getByText("Add a new Task")).toBeInTheDocument();
    expect(
      screen.getByText(/You can add a task by changing the parameters below/i)
    ).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /title/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /add/i })).toBeInTheDocument();
  });

  it("renders correctly in update mode", () => {
    render(<Modal {...baseProps} type="update" />);
    expect(screen.getByText("Update a current Task")).toBeInTheDocument();
    expect(
      screen.getByText(
        /You can update a task by changing the parameters below/i
      )
    ).toBeInTheDocument();
    expect(screen.getByDisplayValue("Test Task")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /update/i })).toBeInTheDocument();
  });

  it("calls setIsOpen(false) when Cancel is clicked", async () => {
    const user = userEvent.setup();
    render(<Modal {...baseProps} />);
    const cancelButton = screen.getByRole("button", { name: /cancel/i });
    await user.click(cancelButton);
    expect(setIsOpen).toHaveBeenCalledWith(false);
  });

  it("calls handleChangeTitle when typing in the title field (create mode)", async () => {
    const user = userEvent.setup();
    render(<Modal {...baseProps} />);
    const input = screen.getByRole("textbox", { name: /title/i });
    await user.type(input, "New Task");
    expect(handleChangeTitle).toHaveBeenCalled();
  });

  it("calls handleChangeStatus when selecting a status (create mode)", async () => {
    const user = userEvent.setup();
    render(<Modal {...baseProps} />);
    const select = screen.getByRole("combobox", { name: /project status/i });
    await user.selectOptions(select, "true");
    expect(handleChangeStatus).toHaveBeenCalled();
  });

  it("calls handlerAction and closes modal when Add is clicked", async () => {
    const user = userEvent.setup();
    render(<Modal {...baseProps} />);
    const addButton = screen.getByRole("button", { name: /add/i });
    await user.click(addButton);
    expect(handlerAction).toHaveBeenCalled();
    expect(setIsOpen).toHaveBeenCalledWith(false);
  });

  it("calls handlerAction with correct data when Update is clicked (update mode)", async () => {
    const user = userEvent.setup();
    render(<Modal {...baseProps} type="update" />);
    const updateButton = screen.getByRole("button", { name: /update/i });

    await user.click(updateButton);

    // Verify handlerAction is called at all
    expect(handlerAction).toHaveBeenCalled();

    // Get the arguments it was called with
    const [passedTask, updatedData] = handlerAction.mock.calls[0];

    // Now check shape and key values safely
    expect(passedTask).toMatchObject({ id: "1", title: "Test Task" });
    expect(updatedData).toMatchObject({ title: "Test Task" });
    expect(typeof updatedData.status).toBe("boolean"); // ensure correct type
  });
  it("closes modal after update (update mode)", async () => {
    const user = userEvent.setup();
    render(<Modal {...baseProps} type="update" />);
    const updateButton = screen.getByRole("button", { name: /update/i });
    await user.click(updateButton);
    expect(setIsOpen).toHaveBeenCalledWith(false);
  });
  it("updates internal title and status state in update mode", async () => {
  const user = userEvent.setup();
  render(<Modal {...baseProps} type="update" />);
  const input = screen.getByRole("textbox", { name: /title/i });
  await user.clear(input);
  await user.type(input, "Updated Task Title");
  const select = screen.getByRole("combobox", { name: /project status/i });
  await user.selectOptions(select, "true");
  const updateButton = screen.getByRole("button", { name: /update/i });
  await user.click(updateButton);

  const [, updatedData] = handlerAction.mock.calls[0];
  expect(updatedData).toMatchObject({ title: "Updated Task Title", status: true });
});
  it("matches snapshot", () => {
    const { asFragment } = render(<Modal {...baseProps} />);
    expect(asFragment()).toMatchSnapshot();
  });
});
