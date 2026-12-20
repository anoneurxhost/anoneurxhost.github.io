import React from "react";
import { render } from "@testing-library/react";
import '@testing-library/jest-dom';
import HackathonEnroll from "@/pages/hackathon/HackathonEnroll";

describe("App Context Integration Tests", () => {
  test("HackathonEnroll page renders", () => {
    render(<HackathonEnroll />);
    expect(true).toBe(true);
  });
});
