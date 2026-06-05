import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Link } from "react-router-dom";
import AdminReels from "../components/admin/AdminReels";
import AdminPortfolio from "../components/admin/AdminPortfolio";
import AdminReviews from "../components/admin/AdminReviews";
import AdminMessages from "../components/admin/AdminMessages";

export default function Admin() {
  const { user, isAdmin, loading, login, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<"reels" | "portfolio" | "reviews" | "messages">("reels");

  if (loading) {
    return <div className="min-h-screen pt-24 pb-12 flex items-center justify-center text-white">Loading...</div>;
  }

  if (!user) {
    return (
      <div className="min-h-screen pt-32 pb-12 flex flex-col items-center justify-center px-6">
        <h1 className="text-3xl font-bold mb-6 text-white">Admin Login</h1>
        <button onClick={login} className="px-6 py-3 bg-white text-black font-medium rounded-full">
          Sign In with Google
        </button>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen pt-32 pb-12 flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-3xl font-bold mb-4 text-red-500">Access Denied</h1>
        <p className="text-gray-400 mb-8 max-w-md">Your account ({user.email}) does not have administrator privileges.</p>
        <button onClick={logout} className="px-6 py-3 bg-white/10 text-white font-medium rounded-full hover:bg-white/20">
          Sign Out
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 font-sans bg-neutral-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-8 border-b border-white/10">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
             <span className="text-sm text-gray-400">{user.email}</span>
             <button onClick={logout} className="text-sm text-red-500 hover:text-red-400 font-medium pb-1 border-b border-red-500/30">Sign Out</button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-64 shrink-0 flex flex-row md:flex-col gap-2 overflow-x-auto pb-4 md:pb-0">
            {(["reels", "portfolio", "reviews", "messages"] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-left px-4 py-3 rounded-lg capitalize font-medium whitespace-nowrap transition-colors ${activeTab === tab ? "bg-amber-500 text-black" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
              >
                Manage {tab}
              </button>
            ))}
          </div>

          <div className="flex-grow bg-black border border-white/5 p-6 md:p-8 rounded-2xl min-h-[500px]">
             {activeTab === "reels" && <AdminReels />}
             {activeTab === "portfolio" && <AdminPortfolio />}
             {activeTab === "reviews" && <AdminReviews />}
             {activeTab === "messages" && <AdminMessages />}
          </div>
        </div>
      </div>
    </div>
  );
}
