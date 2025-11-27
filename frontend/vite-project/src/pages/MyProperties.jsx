import SellerSidebar from "../components/Sidebar";

export default function MyProperties() {
  return (
    <div className="d-flex">
      <SellerSidebar />

      <div className="p-4 w-100">
        <h2>My Properties</h2>
        <p className="text-muted">List of properties will appear here.</p>
      </div>
    </div>
  );
}
