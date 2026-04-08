import React from "react";
import NavImg from "../../assets/images/logo.png";
import MyNavLink from "./MyNavLink";
import { FaGithub } from "react-icons/fa";
const Navbar = () => {

  const navLink = [
  {
  path: '/'
  
  }
  
  ]
  return (
    <nav className="shadow py-2">
      <div className=" flex justify-between items-center max-w-300 mx-auto">
        <img src={NavImg} className="w-12" alt="" />

        <ul className="flex justify-between items-center gap-2">
          <li>
            <MyNavLink to={"/"}>Home</MyNavLink>
          </li>
          <li>
            <MyNavLink to={"/apps"}>Apps</MyNavLink>
          </li>
          <li>
            <MyNavLink to={"/installedApps"}>Installation</MyNavLink>
          </li>
        </ul>
        <button className="btn bg-purple-500">
          <FaGithub></FaGithub>
          Contribute
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
