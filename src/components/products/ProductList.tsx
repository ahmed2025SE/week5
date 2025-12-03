import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/api";
import { toast } from "react-toastify";
import type { Product } from "../../types/Product";

const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/products")
      .then((res) => setProducts(res.data.products))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await api.delete(`/products/${id}`);

      setProducts((prev) => prev.filter((p) => p.id !== id));
      toast.success("Product deleted successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete product");
    }
  };

  if (loading) return <p>Loading Products...</p>;

  return (
    <>
      <div className="flex justify-between w-full mb-5">
        <div></div>
        <div>
          <Link
            to={"add"}
            className="text-white bg-blue-500 hover:bg-blue-400 px-4 py-1 rounded"
          >
            Add New
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto max-h-80 border rounded bg-white">
        <table className="min-w-full border-collapse">
          <thead className="bg-gray-200 sticky top-0">
            <tr>
              <th className="border px-2 py-2">ID</th>
              <th className="border px-2 py-2">Title</th>
              <th className="border px-2 py-2">Price</th>
              <th className="border px-2 py-2">Category</th>
              <th className="border px-2 py-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td className="border px-2 py-2">{p.id}</td>
                <td className="border px-2 py-2">{p.title}</td>
                <td className="border px-2 py-2">${p.price}</td>
                <td className="border px-2 py-2">{p.category}</td>
                <td className="border px-2 py-2">
                  <Link
                    to={`${p.id}`}
                    className="text-blue-500 hover:underline mr-2"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(p.id)}
                    className="text-red-500 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {products.length === 0 && (
              <tr>
                <td colSpan={5} className="border px-2 py-4 text-center text-gray-500">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default ProductList;