import { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { user, token, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Load current user data when the page opens
  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      
      // 1. Send Update Request
      const { data } = await axios.put(
        "http://localhost:5000/api/auth/profile",
        { name, email, password },
        config
      );

      // 2. IMPORTANT: If the server sends back a new token (usually on email/password change), save it!
      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      alert("Profile Updated Successfully!");
      
      // 3. Reload the page so the Dashboard sees the new name immediately
      window.location.reload(); 

    } catch (error) {
      console.error("Update Error:", error);
      // Show the actual error message from the backend (like "Email already taken")
      alert(error.response?.data?.message || "Update Failed");
    }
  };

  const handleDelete = async () => {
    if (confirm("ARE YOU SURE? This will permanently delete your account.")) {
      try {
        const config = { headers: { Authorization: `Bearer ${token}` } };
        await axios.delete("http://localhost:5000/api/auth/profile", config);
        
        logout(); // Log them out from the frontend
        navigate("/login"); // Send them to login screen
      } catch (error) {
        alert(error.response?.data?.message || "Delete Failed");
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white flex justify-center items-center p-4">
      <div className="bg-[#1e1e1e] p-8 rounded-xl shadow-2xl w-full max-w-md border border-gray-700">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-light">Edit Profile</h2>
          <button onClick={() => navigate("/")} className="text-gray-400 hover:text-white">
            Back to Dashboard
          </button>
        </div>

        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
            <label className="block text-gray-400 text-sm mb-1">Name</label>
            <input
              type="text"
              className="w-full p-3 bg-[#2a2a2a] border border-gray-600 rounded text-white focus:border-blue-500 outline-none"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-1">Email</label>
            <input
              type="email"
              className="w-full p-3 bg-[#2a2a2a] border border-gray-600 rounded text-white focus:border-blue-500 outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-1">New Password (Optional)</label>
            <input
              type="password"
              className="w-full p-3 bg-[#2a2a2a] border border-gray-600 rounded text-white focus:border-blue-500 outline-none"
              placeholder="Leave blank to keep current"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-1">Confirm New Password</label>
            <input
              type="password"
              className="w-full p-3 bg-[#2a2a2a] border border-gray-600 rounded text-white focus:border-blue-500 outline-none"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-500 transition shadow-lg shadow-blue-900/20"
          >
            Update Profile
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-700">
          <h3 className="text-red-500 font-bold mb-2">Danger Zone</h3>
          <button
            onClick={handleDelete}
            className="w-full bg-red-900/20 text-red-400 border border-red-900/50 p-3 rounded hover:bg-red-900/40 transition"
          >
            Delete My Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;