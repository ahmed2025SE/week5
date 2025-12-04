import { useState, useEffect, useCallback } from "react";
import { useNavigate, Outlet, Link, useLocation } from "react-router-dom";
import { HiMenuAlt2, HiX, HiHome, HiShoppingBag, HiPlus, HiLogout, HiSearch, HiShieldCheck } from "react-icons/hi";
import api from "../../api/api";

function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [activeMenu, setActiveMenu] = useState<string>("dashboard");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Debounce function
  const debounce = (func: Function, delay: number) => {
    let timeoutId: ReturnType<typeof setTimeout>;
    return function (this: any, ...args: any[]) {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
  };

  // Handle search with debounce
  const handleSearch = useCallback(debounce((query: string) => {
    if (location.pathname.startsWith('/dashboard/products')) {
      if (query.trim()) {
        navigate(`/dashboard/products?search=${encodeURIComponent(query)}`, { replace: true });
      } else {
        navigate('/dashboard/products', { replace: true });
      }
    }
  }, 500), [location.pathname, navigate]);

  // Handle search input change
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    handleSearch(query);
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    navigate("/");
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get("/auth/me");
        setUser(response.data);
      } catch (error) {
        console.error("Failed to fetch user data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const currentPath = location.pathname;

  if (loading) {
    return (
      <div className="flex h-screen w-screen bg-gray-50 items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-gray-900 bg-opacity-50 z-20 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 transform ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-64'
        } lg:translate-x-0 transition-transform duration-300 ease-in-out z-30 w-64 bg-white shadow-lg flex flex-col`}
      >
        <div className="flex-1 flex flex-col">
          {/* Logo */}
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <div className="flex items-center">
              <Link 
                to="/dashboard" 
                className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500 font-sans flex items-center"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
                }}
              >
                <HiShieldCheck className="ml-2 h-5 w-5 text-gray-400" />
                <span>Admin</span>
              </Link>
            </div>
            <button
              onClick={toggleSidebar}
              className="lg:hidden text-gray-500 hover:text-gray-700"
            >
              <HiX className="h-6 w-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-2 py-4 space-y-1">
            <Link
              to="/dashboard"
              className={`flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                currentPath === "/dashboard"
                  ? "bg-orange-50 text-orange-600 font-semibold"
                  : "text-gray-600 hover:bg-orange-50 hover:text-orange-600"
              }`}
            >
              <HiHome className="mr-3 h-5 w-5" />
              Dashboard
            </Link>
            <Link
              to="/dashboard/products"
              className={`flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                currentPath.startsWith("/dashboard/products")
                  ? "bg-orange-50 text-orange-600 font-semibold"
                  : "text-gray-600 hover:bg-orange-50 hover:text-orange-600"
              }`}
            >
              <HiShoppingBag className="mr-3 h-5 w-5" />
              Products
            </Link>
            <Link
              to="/dashboard/products/add"
              className={`flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                currentPath === "/dashboard/products/add"
                  ? "bg-orange-50 text-orange-600 font-semibold"
                  : "text-gray-600 hover:bg-orange-50 hover:text-orange-600"
              }`}
            >
              <div className="flex items-center justify-center mr-3 h-4 w-4 rounded-full border border-current">
                <HiPlus className="h-3 w-3" />
              </div>
              Add Product
            </Link>
          </nav>
          
          {/* Logout Button */}
          <div className="p-4 border-t">
            <button
              onClick={logout}
              className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-md hover:bg-red-100 transition-colors"
            >
              <HiLogout className="mr-2 h-5 w-5" />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden lg:pl-64">
        {/* Top navbar */}
        <header className="bg-white shadow-sm z-10">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center">
              <button 
                onClick={toggleSidebar}
                className="mr-2 text-gray-500 hover:text-gray-600 lg:hidden"
              >
                <HiMenuAlt2 className="h-6 w-6" />
              </button>
              <div className="flex items-center">
                {currentPath.startsWith("/dashboard/products") ? (
                  <HiShoppingBag className="h-5 w-5 text-orange-500 mr-2" />
                ) : (
                  <HiHome className="h-5 w-5 text-orange-500 mr-2" />
                )}
                <h1 className="text-lg font-semibold text-gray-800">
                  {currentPath.startsWith("/dashboard/products") ? "Products" : "Dashboard"}
                </h1>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 sm:space-x-4">
              <form onSubmit={(e) => e.preventDefault()} className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <HiSearch className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      if (searchQuery.trim()) {
                        navigate(`/dashboard/products?search=${encodeURIComponent(searchQuery)}`);
                      } else {
                        navigate('/dashboard/products');
                      }
                    }
                  }}
                  className="block w-40 sm:w-64 md:w-80 lg:w-96 pl-8 sm:pl-10 pr-2 sm:pr-3 py-1.5 sm:py-2 text-sm border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                  placeholder="Search products..."
                />
                <button type="submit" className="sr-only">Search</button>
              </form>
              <button className="p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                <span className="sr-only">View notifications</span>
                <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        {/* Main content area */}
        <main className="flex-1 overflow-y-auto bg-gray-50 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Dashboard;