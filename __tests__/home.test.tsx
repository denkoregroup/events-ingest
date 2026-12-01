import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

describe("Home", () => {
  it("renders the placeholder heading", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { name: "Events Ingest" })).toBeInTheDocument();
  });
});
