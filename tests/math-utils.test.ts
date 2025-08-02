import { add, subtract, multiply, divide } from "../src/math-utils";
import { expect } from "chai";

describe("Math utility functions", (): void => {
  // --- Addition ---
  describe("add()", (): void => {
    it("adds two positive numbers", (): void => {
      expect(add(1, 2)).to.equal(3);
    });
    it("adds two negative numbers", (): void => {
      expect(add(-5, -2)).to.equal(-7);
    });
    it("adds one positive and one negative number", (): void => {
      expect(add(7, -2)).to.equal(5);
    });
    it("uses memoized result", (): void => {
      const first = add(10, 20);
      const second = add(10, 20);
      expect(first).to.equal(second);
    });
  });

  // --- Subtraction ---
  describe("subtract()", (): void => {
    it("subtracts two positive numbers", (): void => {
      expect(subtract(5, 3)).to.equal(2);
    });
    it("subtracts two negative numbers", (): void => {
      expect(subtract(-5, -2)).to.equal(-3);
    });
    it("subtracts one positive and one negative number", (): void => {
      expect(subtract(7, -2)).to.equal(9);
    });
    it("uses memoized result", (): void => {
      const first = subtract(15, 5);
      const second = subtract(15, 5);
      expect(first).to.equal(second);
    });
  });

  // --- Multiplication ---
  describe("multiply()", (): void => {
    it("multiplies two positive numbers", (): void => {
      expect(multiply(3, 4)).to.equal(12);
    });
    it("multiplies by zero", (): void => {
      expect(multiply(5, 0)).to.equal(0);
    });
    it("multiplies negative and positive number", (): void => {
      expect(multiply(-2, 3)).to.equal(-6);
    });
    it("uses memoized result", (): void => {
      const first = multiply(4, 5);
      const second = multiply(4, 5);
      expect(first).to.equal(second);
    });
  });

  // --- Division ---
  describe("divide()", (): void => {
    it("divides two positive numbers", (): void => {
      expect(divide(8, 2)).to.equal(4);
    });
    it("divides a negative by a positive", (): void => {
      expect(divide(-9, 3)).to.equal(-3);
    });
    it("uses memoized result", (): void => {
      const first = divide(20, 5);
      const second = divide(20, 5);
      expect(first).to.equal(second);
    });
    it("throws error when dividing by zero", (): void => {
      expect(() => divide(10, 0)).to.throw("Cannot divide by zero");
    });
  });
});
