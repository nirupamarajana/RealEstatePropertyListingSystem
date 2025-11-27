import SellerSidebar from "../components/Sidebar";

export default function AddProperty() {
  return (
    <div className="d-flex">
      <SellerSidebar />

      <div className="p-4 w-100">
        <h2 className="mb-3">Add Property</h2>

        <div className="card p-4 shadow">

          <div className="mb-3">
            <label className="form-label">Property Title</label>
            <input className="form-control" />
          </div>

          <div className="mb-3">
            <label className="form-label">Price</label>
            <input className="form-control" />
          </div>

          <div className="mb-3">
            <label className="form-label">Location</label>
            <input className="form-control" />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea className="form-control"></textarea>
          </div>

          <div className="mb-3">
            <label className="form-label">Image URL</label>
            <input className="form-control" />
          </div>

          <button className="btn btn-primary">Add Property</button>
        </div>
      </div>
    </div>
  );
}
