/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { Toaster } from "react-hot-toast";
import { MessageCircle } from "lucide-react";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Admin from "./pages/Admin";

function FloatingWhatsApp() {
  return (
    <a 
      href="https://wa.me/918542962865"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-[100] w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:scale-110 transition-transform duration-300"
    >
      <MessageCircle size={28} className="text-white relative left-0.5" />
    </a>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin/*" element={<Admin />} />
          </Routes>
        </Layout>
        <FloatingWhatsApp />
        <Toaster position="bottom-right" />
      </BrowserRouter>
    </AuthProvider>
  );
}
