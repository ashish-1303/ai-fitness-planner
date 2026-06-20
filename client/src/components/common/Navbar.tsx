import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { FaUserCircle } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <nav className="bg-white shadow-md">
      <div className="mx-auto flex text-blue-800 text-lg font-bold max-w-7xl items-center justify-between p-4">
        AI Fitness Planner
        {isAuthenticated ? (
          <div className="flex items-center gap-5">
            <span className="hidden text-md text-gray-600 sm:block">
              Hi, {user?.name}
            </span>
            <Link
              to="/profile"
              title="Profile"
              className="text-3xl text-blue-600 transition hover:text-blue-800"
            >
             <FaUserCircle />
            </Link>
            <button
              onClick={logout}
              className="rounded-lg px-1 py-1 text-2xl cursor-pointer"
            >
             <FiLogOut />
            </button>
          </div>
        ) : (
          <div className="flex gap-3">
            <Link to="/login" className="rounded-lg border px-4 py-2">
              Login
            </Link>

            <Link
              to="/register"
              className="rounded-lg bg-blue-600 px-4 py-2 text-white"
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};
export default Navbar;
