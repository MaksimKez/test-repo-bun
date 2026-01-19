import { describe, expect, test } from "bun:test";

describe("failing tests", () => {
  test("failing test 1: false should be true", () => {
    expect(false).toBe(true);
  });

  test("failing test 2: 1 should equal 2", () => {
    expect(1).toBe(2);
  });

  test("failing test 3: empty string should have content", () => {
    expect("").toBe("not empty");
  });

  test("failing test 4: null should be defined", () => {
    expect(null).toBeDefined();
  });

  test("failing test 5: array should contain value", () => {
    expect([1, 2, 3]).toContain(5);
  });
});

describe("passing tests", () => {
  test("passing test 1: true should be true", () => {
    expect(true).toBe(true);
  });

  test("passing test 2: 2 should equal 2", () => {
    expect(2).toBe(2);
  });

  test("passing test 3: hello should be hello", () => {
    expect("hello").toBe("hello");
  });

  test("passing test 4: array should contain first element", () => {
    expect([1, 2, 3]).toContain(1);
  });

  test("passing test 5: object should have property", () => {
    expect({ name: "test" }).toHaveProperty("name");
  });
});
