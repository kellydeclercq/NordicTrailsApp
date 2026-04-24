import React from "react";
import { Outlet } from "react-router";
import Header from "../components/General/Header";
import Footer from "../components/General/Footer";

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
