import { useRef, useEffect } from "react";

function SearchBar({
  searchTerm,
  setSearchTerm
}) {
  const searchRef = useRef(null);

  useEffect(() => {
    searchRef.current.focus();
  }, []);

  return (
    <input
      ref={searchRef}
      type="text"
      placeholder="Search products..."
      value={searchTerm}
      onChange={(e) =>
        setSearchTerm(e.target.value)
      }
      className="search-input"
    />
  );
}

export default SearchBar;