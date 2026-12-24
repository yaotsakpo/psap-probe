import { describe, it, expect } from "vitest";
import { emptyStore } from "../vendor/psap/authority";
describe("scaffold", () => {
  it("imports PSAP core from the repo root", () => {
    expect(emptyStore().assertions).toEqual([]);
  });
});
