import {
  render,
  screen,
  fireEvent
} from "@testing-library/react";

import SearchBar
from "../components/SearchBar";

describe("SearchBar", () => {

  test(
    "updates search value",
    () => {

      const setSearchTerm =
        vi.fn();

      render(
        <SearchBar
          searchTerm=""
          setSearchTerm={
            setSearchTerm
          }
        />
      );

      const input =
        screen.getByPlaceholderText(
          /search products/i
        );

      fireEvent.change(
        input,
        {
          target: {
            value: "MacBook"
          }
        }
      );

      expect(
        setSearchTerm
      ).toHaveBeenCalled();

    }
  );

});