import { describe, expect, it } from "vitest";
import { ZOOM_DEFAULT, ZOOM_MAX, ZOOM_MIN, getZoom, parseZoom, setZoom, stepZoom } from "@/lib/zoom";

describe("page zoom", () => {
  it("steps by 10%, stops at both limits, and reset returns to 100%", () => {
    expect(stepZoom(100, 1)).toBe(110);
    expect(stepZoom(100, -1)).toBe(90);

    let z = ZOOM_DEFAULT;
    for (let i = 0; i < 20; i++) z = stepZoom(z, 1);
    expect(z).toBe(ZOOM_MAX);
    for (let i = 0; i < 20; i++) z = stepZoom(z, -1);
    expect(z).toBe(ZOOM_MIN);

    setZoom(z);
    expect(getZoom()).toBe(70);
    setZoom(ZOOM_DEFAULT);
    expect(getZoom()).toBe(100);
  });

  it("ignores invalid saved values", () => {
    for (const bad of [null, "", "abc", "105", "60", "170", "1e2x", "NaN"]) expect(parseZoom(bad)).toBeUndefined();
    expect(parseZoom("120")).toBe(120);
  });
});
