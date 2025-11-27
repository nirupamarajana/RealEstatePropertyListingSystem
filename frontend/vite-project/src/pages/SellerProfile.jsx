import SellerSidebar from "../components/Sidebar";

export default function SellerProfile() {
  return (
    <div className="d-flex">
      <SellerSidebar />

      <div className="p-4 w-100">
        <h2>Seller Profile</h2>
        <p className="text-muted">Profile info will be displayed here.</p>
      </div>
    </div>
  );
}
