import "bootstrap/dist/css/bootstrap.min.css";

export default function SellerRegister() {
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
    backgroundImage: "url('/IMG.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    width: "100%",
    height: "100vh",   
  }}
    >
      <div className="card p-4 shadow-lg" style={{ width: "420px", borderRadius: "15px" }}>
        <h3 className="text-center mb-3 fw-bold">Seller Registration</h3>

        <form>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-control" placeholder="Enter full name" />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" placeholder="Enter email" />
          </div>

          <div className="mb-3">
            <label className="form-label">Phone Number</label>
            <input type="text" className="form-control" placeholder="Enter phone number" />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" placeholder="Create password" />
          </div>

          <button className="btn btn-success w-100">Register</button>

          <p className="text-center mt-3">
            Already have an account? <a href="/seller/login">Login</a>
          </p>
        </form>
      </div>
    </div>
  );
}
