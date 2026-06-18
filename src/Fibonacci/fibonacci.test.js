import { fibs, fibsRec } from "./fibonacci";

describe("fibs", () => {
  test("returns [] when input is 0", () => {
    expect(fibs(0)).toEqual([]);
  });
  test("returns [0] when input is 1", () => {
    expect(fibs(1)).toEqual([0]);
  });
  test("returns [0, 1] when input is 2", () => {
    expect(fibs(2)).toEqual([0, 1]);
  });
  test("returns [0, 1, 1, 2, 3] when input is 5", () => {
    expect(fibs(5)).toEqual([0, 1, 1, 2, 3]);
  });
  test("returns [0, 1, 1, 2, 3, 5, 8, 13] when input is 8", () => {
    expect(fibs(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
  });
  test("returns undefined if input is invalid", () => {
    expect(fibs("Hello")).toBe(undefined);
    expect(fibs(-2)).toBe(undefined);
    expect(fibs(NaN)).toBe(undefined);
    expect(fibs(true)).toBe(undefined);
  });
});



describe("fibsRec", () => {
  test("returns [] when input is 0", () => {
    expect(fibsRec(0)).toEqual([]);
  });
  test("returns [0] when input is 1", () => {
    expect(fibsRec(1)).toEqual([0]);
  });
  test("returns [0, 1] when input is 2", () => {
    expect(fibsRec(2)).toEqual([0, 1]);
  });
  test("returns [0, 1, 1, 2, 3] when input is 5", () => {
    expect(fibsRec(5)).toEqual([0, 1, 1, 2, 3]);
  });
  test("returns [0, 1, 1, 2, 3, 5, 8, 13] when input is 8", () => {
    expect(fibsRec(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
  });
  test("returns undefined if input is invalid", () => {
    expect(fibsRec("Hello")).toBe(undefined);
    expect(fibsRec(-2)).toBe(undefined);
    expect(fibsRec(NaN)).toBe(undefined);
    expect(fibsRec(true)).toBe(undefined);
  });
});
