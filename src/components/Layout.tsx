import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-amber-500/30 font-sans">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
