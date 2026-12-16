import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { Button } from "./button";

describe("Button sizes (A11Y-05)", () => {
  test("icon size is a 44px touch target", () => {
    render(
      <Button size="icon" aria-label="Icon action">
        +
      </Button>
    );

    const button = screen.getByRole("button", { name: "Icon action" });
    expect(button.className).toContain("h-11");
    expect(button.className).toContain("w-11");
    expect(button.className).not.toContain("h-9");
  });

  test("icon-sm preserves the previous compact 36px geometry", () => {
    render(
      <Button size="icon-sm" aria-label="Compact icon action">
        +
      </Button>
    );

    const button = screen.getByRole("button", { name: "Compact icon action" });
    expect(button.className).toContain("h-9");
    expect(button.className).toContain("w-9");
  });

  test("default and sm sizes are unchanged", () => {
    const { rerender } = render(<Button>Default</Button>);
    expect(screen.getByRole("button", { name: "Default" }).className).toContain("h-9");

    rerender(<Button size="sm">Small</Button>);
    expect(screen.getByRole("button", { name: "Small" }).className).toContain("h-8");
  });
});
