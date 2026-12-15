import React from "react";
import { render, screen, act } from "@testing-library/react";
import { describe, expect, test, vi, afterEach } from "vitest";
import type { Editor } from "@tiptap/core";
import { BubbleToolbar } from "./bubble-toolbar";

function createMockEditor(coords = { left: 200, top: 200, bottom: 224 }) {
  const listeners: Record<string, Array<(...args: unknown[]) => void>> = {};

  const chain = {
    focus: vi.fn().mockReturnThis(),
    toggleBold: vi.fn().mockReturnThis(),
    toggleItalic: vi.fn().mockReturnThis(),
    toggleStrike: vi.fn().mockReturnThis(),
    toggleHeading: vi.fn().mockReturnThis(),
    toggleBlockquote: vi.fn().mockReturnThis(),
    toggleCode: vi.fn().mockReturnThis(),
    extendMarkRange: vi.fn().mockReturnThis(),
    setLink: vi.fn().mockReturnThis(),
    unsetLink: vi.fn().mockReturnThis(),
    run: vi.fn(),
  };

  const editor = {
    isDestroyed: false,
    isEditable: true,
    state: {
      selection: { from: 2, to: 8, empty: false },
    },
    view: {
      focus: vi.fn(),
      coordsAtPos: vi.fn((pos: number) =>
        pos === 2
          ? { left: coords.left, top: coords.top, bottom: coords.bottom, right: coords.left + 40 }
          : { left: coords.left + 40, top: coords.top, bottom: coords.bottom, right: coords.left + 80 }
      ),
    },
    getAttributes: vi.fn(() => ({})),
    isActive: vi.fn(() => false),
    chain: vi.fn(() => chain),
    on: vi.fn((event: string, handler: (...args: unknown[]) => void) => {
      listeners[event] = listeners[event] ?? [];
      listeners[event].push(handler);
    }),
    off: vi.fn((event: string, handler: (...args: unknown[]) => void) => {
      listeners[event] = (listeners[event] ?? []).filter((l) => l !== handler);
    }),
    emit: (event: string, ...args: unknown[]) => {
      listeners[event]?.forEach((handler) => handler(...args));
    },
    _chain: chain,
  };

  return editor;
}

function renderToolbar(coords?: { left: number; top: number; bottom: number }) {
  const mockEditor = createMockEditor(coords);
  const utils = render(<BubbleToolbar editor={mockEditor as unknown as Editor} />);
  act(() => {
    mockEditor.emit("selectionUpdate");
  });
  const toolbar = screen.getByRole("toolbar", { name: "Contextual formatting options" });
  return { mockEditor, toolbar: toolbar as HTMLElement, ...utils };
}

afterEach(() => {
  Object.defineProperty(window, "innerWidth", { value: 1024, configurable: true });
});

describe("BubbleToolbar touch targets and viewport containment", () => {
  test("toggle buttons are 44px touch targets inside a viewport-capped toolbar", () => {
    const { toolbar } = renderToolbar();

    for (const label of ["Bold", "Italic", "Strikethrough", "Heading 2", "Blockquote", "Inline Code", "Link"]) {
      const button = screen.getByRole("button", { name: label });
      expect(button.className, label).toContain("h-11");
      expect(button.className, label).toContain("w-11");
    }

    expect(toolbar.className).toContain("max-w-[calc(100vw-2rem)]");
    expect(toolbar.className).toContain("overflow-x-auto");
  });

  test("clamps the toolbar inside a 390px viewport for right-edge selections", () => {
    Object.defineProperty(window, "innerWidth", { value: 390, configurable: true });
    const { toolbar } = renderToolbar({ left: 340, top: 200, bottom: 224 });

    const left = parseFloat(toolbar.style.left);
    // jsdom reports offsetWidth 0, so the implementation falls back to its
    // widest-content estimate (360px): half = 180, margin = 8.
    expect(left).toBeLessThanOrEqual(390 - 180 - 8);
    expect(left).toBeGreaterThanOrEqual(180 + 8);
  });

  test("flips below the selection near the viewport top", () => {
    const { toolbar } = renderToolbar({ left: 200, top: 30, bottom: 54 });

    expect(toolbar.style.transform).toContain("translate(-50%, 0)");
    expect(parseFloat(toolbar.style.top)).toBe(64);
  });

  test("link mode actions are 44px touch targets", () => {
    renderToolbar();

    act(() => {
      screen.getByRole("button", { name: "Link" }).click();
    });

    expect(screen.getByRole("button", { name: "Apply link" }).className).toContain("h-11");
    expect(screen.getByRole("button", { name: "Cancel link editing" }).className).toContain("h-11");
    expect(screen.getByRole("textbox", { name: "Link URL input" }).className).toContain("h-11");
  });
});
