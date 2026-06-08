import DashboardStats
from "../components/DashboardStats";

function HomePage() {
  return (
    <div className="container">

      <h1>
        TechHub Admin Dashboard
      </h1>

      <p>
        Manage products,
        inventory and pricing.
      </p>

      <DashboardStats />

    </div>
  );
}

export default HomePage;