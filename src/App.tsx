import { Routes, Route } from "react-router-dom";
import Login from "./components/auth/Login";
import Dashboard from "./components/dashboard/Dashboard";

import Products from "./components/products/Products";
import ProductList from "./components/products/ProductList";
import ProductForm from "./components/products/ProductsForm";

import DashboardIndex from "./components/dashboard/DashboardIndex";

function App() {
  return (
    <Routes>
      {/* Login page */}
      <Route path="" element={<Login />} />

      {/* Dashboard Layout */}
      <Route path="dashboard" element={<Dashboard />}>

        {/* Dashboard home */}
        <Route index element={<DashboardIndex />} />

        {/* Products CRUD */}
        <Route path="products" element={<Products />}>
          <Route index element={<ProductList />} />
          <Route path="add" element={<ProductForm />} />
          <Route path=":id" element={<ProductForm />} />
        </Route>

      </Route>
    </Routes>
  );
}

export default App;