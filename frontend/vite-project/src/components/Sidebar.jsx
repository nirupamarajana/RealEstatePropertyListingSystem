export default function SellerSidebar() {
  return (
    <div className="bg-dark text-white p-3" style={{ width: "250px", minHeight: "100vh" }}>
      <h4 className="fw-bold mb-4">🏠 Seller Menu</h4>

      <ul className="list-group">

        <a href="/seller/dashboard" className="list-group-item list-group-item-action">
          📊 Dashboard
        </a>

        <a href="/seller/add-property" className="list-group-item list-group-item-action">
          ➕ Add Property
        </a>

        <a href="/seller/my-properties" className="list-group-item list-group-item-action">
          🏘 Manage Properties
        </a>

        <a href="/seller/profile" className="list-group-item list-group-item-action">
          👤 Profile
        </a>
      </ul>
    </div>
  );
}
