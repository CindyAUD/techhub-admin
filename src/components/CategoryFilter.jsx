function CategoryFilter({
  category,
  setCategory
}) {
  return (
    <select
      value={category}
      onChange={(e) =>
        setCategory(e.target.value)
      }
      className="category-select"
    >
      <option value="All">
        All Categories
      </option>

      <option value="Laptop">
        Laptop
      </option>

      <option value="Phone">
        Phone
      </option>

      <option value="Audio">
        Audio
      </option>
    </select>
  );
}

export default CategoryFilter;