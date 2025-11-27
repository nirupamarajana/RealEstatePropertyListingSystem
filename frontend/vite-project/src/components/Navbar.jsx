export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <a className="navbar-brand" href="/">RealEstate</a>

      <div className="collapse navbar-collapse">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <a className="nav-link" href="/seller/login">Seller Login</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="/seller/register">Register</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
