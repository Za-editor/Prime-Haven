import React from "react";
import {Outlet} from "react-router-dom";
import NavBar from "../common/NavBar.jsx";
import Footer from "../common/Footer.jsx";

const Layout = () => {
  return (
    <>
      {/*Navbar*/}
      <NavBar />
      {/* Main*/}
      <main>
        <Outlet />
      </main>
      {/* Footer*/}
      <Footer />
    </>
  );
};

export default Layout;
