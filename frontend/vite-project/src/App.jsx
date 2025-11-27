import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import './index.css';

import SellerLogin from "./pages/SellerLogin";
import SellerRegister from "./pages/SellerRegister";
import SellerDashboard from "./pages/SellerDashboard";
import AddProperty from "./pages/AddProperty";
import EditProperty from "./pages/EditProperty";
import MyProperties from "./pages/MyProperties";
import ViewProperty from "./pages/ViewProperty";
import SellerProfile from "./pages/SellerProfile";

export default function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/seller/login" element={<SellerLogin />} />
        <Route path="/seller/register" element={<SellerRegister />} />
        <Route path="/seller/dashboard" element={<SellerDashboard />} />
        <Route path="/seller/add-property" element={<AddProperty />} />
        <Route path="/seller/edit-property/:id" element={<EditProperty />} />
        <Route path="/seller/my-properties" element={<MyProperties />} />
        <Route path="/seller/view-property/:id" element={<ViewProperty />} />
        <Route path="/seller/profile" element={<SellerProfile />} />
        <Route path=""/>
      </Routes>
    </Router>
  );
}
