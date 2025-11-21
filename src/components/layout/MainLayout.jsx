import React from "react";
import Header from "../Header";
import Footer from "../Footer";
import { Outlet } from "react-router-dom";
import Apipage from "../../pages/apipage";
import Detailpage from "../../pages/Detailpage";

const MainLayout = () => {
  return (
    <>
      <Header />
      <Apipage/>
      <Detailpage/>
      <Outlet />
      <Footer />
    </>
  );
};

export default MainLayout;
