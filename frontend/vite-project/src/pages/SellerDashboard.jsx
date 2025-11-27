import SellerSidebar from "../components/Sidebar";

export default function SellerDashboard() {
  return (
    <div className="d-flex">

      {/* LEFT SIDEBAR */}
      <SellerSidebar />

      {/* MAIN CONTENT */}
      <div className="container-fluid p-4">

        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold text-primary">Seller Dashboard</h2>
          <button className="btn btn-outline-danger fw-bold">Logout</button>
        </div>

        {/* TOP CARDS */}
        <div className="row g-4 mb-4">
          <div className="col-md-3">
            <div className="card shadow-sm border-0 rounded-4 hover-scale text-center">
              <h5 className="fw-bold text-success mt-3">Total Properties</h5>
              <p className="display-6 fw-bold">12</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm border-0 rounded-4 hover-scale text-center">
              <h5 className="fw-bold text-warning mt-3">Pending</h5>
              <p className="display-6 fw-bold">5</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm border-0 rounded-4 hover-scale text-center">
              <h5 className="fw-bold text-primary mt-3">Approved</h5>
              <p className="display-6 fw-bold">6</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm border-0 rounded-4 hover-scale text-center">
              <h5 className="fw-bold text-danger mt-3">Rejected</h5>
              <p className="display-6 fw-bold">1</p>
            </div>
          </div>
        </div>

        {/* Banner Image */}
        <div className="card shadow-sm border-0 rounded-4 mb-4 overflow-hidden">
          <img 
            src="/dashbordimg" 
            alt="Real Estate Banner" 
            className="card-img-top"
            style={{ height: "280px", objectFit: "cover", transition: "transform 0.3s" }}
          />
        </div>

        {/* Quick Actions */}
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow-sm text-center p-4 border-0 rounded-4 hover-scale">
              <h5 className="fw-bold">Add New Property</h5>
              <p className="text-muted">Upload a new property listing easily.</p>
              <a href="/seller/add-property" className="btn btn-primary fw-bold">Add Property</a>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm text-center p-4 border-0 rounded-4 hover-scale">
              <h5 className="fw-bold">Manage Properties</h5>
              <p className="text-muted">Edit or delete your existing listings.</p>
              <a href="/seller/my-properties" className="btn btn-success fw-bold">Manage</a>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm text-center p-4 border-0 rounded-4 hover-scale">
              <h5 className="fw-bold">Seller Profile</h5>
              <p className="text-muted">Update your personal information.</p>
              <a href="/seller/profile" className="btn btn-warning fw-bold">View Profile</a>
            </div>
          </div>
        </div>
      </div>

      {/* Hover Effects */}
      <style jsx>{`
        .hover-scale:hover {
          transform: translateY(-5px);
          transition: transform 0.3s;
        }
        .card-img-top:hover {
          transform: scale(1.05);
        }
      `}</style>
    </div>
  );
}
