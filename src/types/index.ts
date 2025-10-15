import React from "react";

export type Task = {
  id: string |number;
  title: string;
  status: boolean;
  date: string;
};

export type AddTaskProps = {
  addNewTask: (task: Task) => void;
};
export type ListProps = {
  tasks: Task[];
  removeTask: (id: string | number) => void;
  handleCheckTask: (task: Task) => void;
  updateTask: (task: Task, updates: { title: string; status: boolean }) => void;
};

export type ModalProps = {
  type: "create" | "update";
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  title: string;
  handleChangeTitle: (e: React.ChangeEvent<HTMLInputElement>) => void;
  status: boolean;
  handleChangeStatus: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  handlerAction: (...args: any[]) => void;
  task?: Task;
}

export type  TaskProps = {
  task: Task;
  removeTask: (id: string | number) => void;
  handleCheckTask: (task: Task) => void;
  updateTask: (task: Task, updates: { title: string; status: boolean }) => void;
} 