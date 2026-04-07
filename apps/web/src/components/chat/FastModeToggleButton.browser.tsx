import "../../index.css";

import { page } from "vitest/browser";
import { afterEach, describe, expect, it, vi } from "vitest";
import { render } from "vitest-browser-react";

import { FastModeToggleButton } from "./FastModeToggleButton";

describe("FastModeToggleButton", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("renders an off-state button with the correct accessibility attributes", async () => {
    const host = document.createElement("div");
    document.body.append(host);
    const onToggle = vi.fn();
    const screen = await render(<FastModeToggleButton enabled={false} onToggle={onToggle} />, {
      container: host,
    });

    try {
      const button = page.getByRole("button", { name: "Enable fast mode" });
      await expect.element(button).toBeInTheDocument();
      expect(document.querySelector("button")?.getAttribute("aria-pressed")).toBe("false");
    } finally {
      await screen.unmount();
      host.remove();
    }
  });

  it("invokes the toggle handler and exposes the on-state label", async () => {
    const host = document.createElement("div");
    document.body.append(host);
    const onToggle = vi.fn();
    const screen = await render(<FastModeToggleButton enabled={true} onToggle={onToggle} />, {
      container: host,
    });

    try {
      const button = page.getByRole("button", { name: "Disable fast mode" });
      await button.click();
      expect(onToggle).toHaveBeenCalledTimes(1);
      expect(document.querySelector("button")?.getAttribute("aria-pressed")).toBe("true");
    } finally {
      await screen.unmount();
      host.remove();
    }
  });
});
