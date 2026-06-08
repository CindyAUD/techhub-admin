import useProducts
from "../hooks/useProducts";

function DashboardStats() {
  const { products } =
    useProducts();

  const totalProducts =
    products.length;

  const lowStock =
    products.filter(
      (product) => product.stock < 15
    ).length;

  const inventoryValue =
    products.reduce(
      (total, product) =>
        total +
        product.price *
          product.stock,
      0
    );
    const featuredProducts =
  products.filter(
    (product) =>
      product.featured
  ).length;

  return (
    <div className="stats-grid">

      <div className="stat-card">
        <h3>Total Products</h3>
        <p>{totalProducts}</p>
      </div>

      <div className="stat-card">
        <h3>Low Stock</h3>
        <p>{lowStock}</p>
      </div>

      <div className="stat-card">
        <h3>Inventory Value</h3>

        <p>
          $
          {inventoryValue.toLocaleString()}
        </p>
      </div>
      <div className="stat-card">

  <h3>
    Featured Products
  </h3>

  <p>
    {featuredProducts}
  </p>

</div>

    </div>
    
  );
}

export default DashboardStats;