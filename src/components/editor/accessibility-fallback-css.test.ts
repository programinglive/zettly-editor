import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "vitest";

const css = readFileSync(
  join(process.cwd(), "src/components/editor/zettly-editor.css"),
  "utf8"
);

function ruleBody(selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = css.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`));
  expect(match, `missing shipped CSS rule for ${selector}`).toBeTruthy();
  return match?.[1] ?? "";
}

describe("Shipped CSS accessibility fallbacks (A11Y-03/A11Y-04)", () => {
  test("editor surface carries a focus-within ring in shipped CSS", () => {
    const body = ruleBody("[data-zettly-editor-surface]:focus-within");
    expect(body).toContain("box-shadow: 0 0 0 2px");
    expect(body).toContain("rgb(99 102 241 / 0.7)");
  });

  test("inserter button hit area is 44px in shipped CSS", () => {
    const body = ruleBody("[data-zettly-block-inserter] > button");
    expect(body).toContain("width: 2.75rem");
    expect(body).toContain("height: 2.75rem");
  });

  test("inserter visual circle stays 24px in shipped CSS", () => {
    const body = ruleBody("[data-zettly-inserter-visual]");
    expect(body).toContain("width: 1.5rem");
    expect(body).toContain("height: 1.5rem");
  });

  test("block menu offsets clear the 44px hit area in shipped CSS", () => {
    const body = ruleBody("[data-zettly-block-menu]");
    expect(body).toContain("left: 2.75rem");
    expect(body).toContain("top: 0.625rem");
  });
});
