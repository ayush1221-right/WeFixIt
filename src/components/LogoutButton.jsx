
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function LogoutButton() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const success = await logout();

    if (success) {
      navigate("/login");
    } else {
      alert("Logout failed. Please try again.");
    }
  };

  return (
    <button onClick={handleLogout}>
      Logout
    </button>
  );
}
