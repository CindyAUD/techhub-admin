import {
  render,
  screen
} from "@testing-library/react";

import { BrowserRouter }
from "react-router-dom";

import Navbar
from "../components/Navbar";

describe("Navbar", () => {

  test(
    "renders navigation links",
    () => {

      render(
        <BrowserRouter>
          <Navbar />
        </BrowserRouter>
      );

      expect(
        screen.getByText(
          "Dashboard"
        )
      ).toBeInTheDocument();

      expect(
        screen.getByText(
          "Products"
        )
      ).toBeInTheDocument();

      expect(
        screen.getByText(
          "Add Product"
        )
      ).toBeInTheDocument();

    }
  );

});