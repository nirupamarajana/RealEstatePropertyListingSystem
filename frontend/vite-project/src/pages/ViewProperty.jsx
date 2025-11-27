import SellerSidebar from "../components/Sidebar";


export default function ViewProperty() {
  return (
    <div className="d-flex">
      <SellerSidebar />

      <div className="p-4 w-100">
        <h2>View Property</h2>
        <p className="text-muted">Property full details will appear here.</p>
      </div>
    </div>
  );
}
