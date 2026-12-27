import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import Modal from "../components/common/Modal";

function ModalHarness() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Открыть окно</button>
      <Modal isOpen={open} onClose={() => setOpen(false)} title="Информация о товаре">
        <button>Первое действие</button>
        <button>Последнее действие</button>
      </Modal>
    </>
  );
}

describe("accessible product modal", () => {
  it("moves focus into the dialog and restores it after Escape", async () => {
    const user = userEvent.setup();
    render(<ModalHarness />);
    const opener = screen.getByRole("button", { name: "Открыть окно" });
    await user.click(opener);
    expect(screen.getByRole("dialog", { name: "Информация о товаре" })).toHaveFocus();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
  });

  it("keeps Tab focus inside the dialog", async () => {
    const user = userEvent.setup();
    render(<ModalHarness />);
    await user.click(screen.getByRole("button", { name: "Открыть окно" }));
    const close = screen.getByRole("button", { name: "Закрыть" });
    const first = screen.getByRole("button", { name: "Первое действие" });
    const last = screen.getByRole("button", { name: "Последнее действие" });
    await user.tab();
    expect(close).toHaveFocus();
    await user.tab({ shift: true });
    expect(last).toHaveFocus();
    await user.tab();
    expect(close).toHaveFocus();
    await user.tab();
    expect(first).toHaveFocus();
  });

  it("closes from the close button", async () => {
    const user = userEvent.setup();
    render(<ModalHarness />);
    await user.click(screen.getByRole("button", { name: "Открыть окно" }));
    await user.click(screen.getByRole("button", { name: "Закрыть" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
