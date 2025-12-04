import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { HiSearch } from "react-icons/hi";
import api from "../../api/api";
import { toast } from "react-toastify";
import type { Product } from "../../types/Product";
import { FiEdit3, FiTrash2, FiPlus } from "react-icons/fi";

const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    api
      .get("/products")
      .then((res) => {
        const productsData = res.data.products || res.data;
        setProducts(productsData);
        setFilteredProducts(productsData);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filtered = products.filter(product => 
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (product.description && product.description.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      setFilteredProducts(filtered);
    } else {
      setFilteredProducts(products);
    }
  }, [searchQuery, products]);

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await api.delete(`/products/${id}`);

      setProducts((prev) => prev.filter((p) => p.id !== id));
      setFilteredProducts((prev) => prev.filter((p) => p.id !== id));
      toast.success("Product deleted successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete product");
    }
  };

  const showSearchResults = searchQuery && filteredProducts.length > 0;
  const noSearchResults = searchQuery && filteredProducts.length === 0;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
            Products
          </h2>
          {searchQuery && (
            <p className="text-sm text-gray-500 mt-1">
              Search results for: "{searchQuery}"
              <button 
                onClick={() => window.location.href = '/dashboard/products'}
                className="ml-2 text-orange-600 hover:text-orange-800 text-sm"
              >
                (Clear)
              </button>
            </p>
          )}
        </div>
        <Link
          to="add"
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-orange-600 border border-transparent rounded-md shadow-sm hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors"
        >
          <FiPlus className="w-4 h-4" />
          <span className="ml-2">Add New Product</span>
        </Link>
      </div>

      {noSearchResults ? (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <HiSearch className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-lg font-medium text-gray-900">No products found</h3>
          <p className="mt-1 text-gray-500">No products match your search for "{searchQuery}"</p>
          <div className="mt-6">
            <button
              type="button"
              onClick={() => window.location.href = '/dashboard/products'}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
            >
              Clear search
            </button>
          </div>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-500">No products found.</p>
          <Link
            to="add"
            className="mt-4 inline-block px-4 py-2 text-sm font-medium text-orange-600 hover:text-orange-700"
          >
            Add your first product →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-100 flex flex-col h-full"
            >
              {/* Product Image */}
              <div className="h-48 overflow-hidden bg-gradient-to-br from-orange-100 to-amber-100">
                {product.thumbnail && product.thumbnail.startsWith('http') ? (
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback to a colored initial if image fails to load
                      (e.target as HTMLImageElement).style.display = 'none';
                      const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                ) : null}
                
                {/* Fallback with product initial */}
                <div className={`w-full h-full flex items-center justify-center ${
                  product.thumbnail && product.thumbnail.startsWith('http') ? 'hidden' : 'flex'
                }`}>
                  <span className="text-6xl font-bold text-orange-300">
                    {product.title ? product.title.charAt(0).toUpperCase() : 'P'}
                  </span>
                </div>
              </div>

              <div className="p-5 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
                    {product.title}
                  </h3>
                  <span className="px-3 py-1 bg-orange-100 text-orange-800 text-sm font-medium rounded-full whitespace-nowrap ml-2">
                    ${product.price}
                  </span>
                </div>

                <span className="text-sm text-orange-600 font-medium mb-3">
                  {product.category}
                </span>

                {product.description && (
                  <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                    {product.description}
                  </p>
                )}

                <div className="mt-auto pt-4 border-t border-gray-100">
                  <div className="flex justify-end space-x-3">
                    <Link
                      to={`${product.id}`}
                      className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 rounded-full transition-colors duration-200"
                      title="Edit product"
                    >
                      <FiEdit3 className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleDelete(product.id);
                      }}
                      className="p-2 text-red-600 bg-red-50 hover:bg-red-100 hover:text-red-700 rounded-full transition-colors duration-200"
                      title="Delete product"
                    >
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;