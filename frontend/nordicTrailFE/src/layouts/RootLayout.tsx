import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Outlet } from "react-router";

const RootLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#111316] text-neutral-200">
      <Header />
      <div className="grow pt-20">
        <Outlet />
      </div>

      <Footer />
    </div>
  );
};

export default RootLayout;
