import "bootstrap/dist/css/bootstrap.min.css";

export default function SellerLogin() {
  return (
    <div
      className="d-flex justify-content-center align-items-center"
    style={{
    backgroundImage: "url('/H1.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    width: "100%",
    height: "100vh",   
  }}

    >
      <div className="card p-4 shadow-lg" style={{ width: "380px", borderRadius: "15px" }}>
        <h3 className="text-center mb-3 fw-bold">Seller Login</h3>

        <form>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" placeholder="Enter your email" />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" placeholder="Enter password" />
          </div>

          <button className="btn btn-primary w-100">Login</button>

          <p className="text-center mt-3">
            Don’t have an account? <a href="/seller/register">Register</a>
          </p>
        </form>
      </div>
    </div>
  );
}
