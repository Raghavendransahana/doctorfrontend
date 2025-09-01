import React from "react";
import { assets } from "../assets/assets_frontend/assets";

const Footer = () => {
  return (
    <div className="mt-32">
      <div className=" hidden md:flex flex-row justify-center items-center md:space-x-10 md:space-y-0 py-6">
       
        <div className="text-center md:text-left">
          <img src={assets.logo} alt="Logo" className="mx-auto md:mx-0" />
          <p className="text-xs font-extralight mt-2">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Amet, velit! Cumque reiciendis voluptatum explicabo necessitatibus, molestiae repudiandae. Maiores minima quisquam commodi id aut pariatur, dolore hic nulla. Magni, quis natus.
          </p>
        </div>

       
        <div className="flex justify-between space-x-8 ml-45 ">
          <div className="mr-45">
            <h2 className="font-semibold">Company</h2> <br />
            <ul className="text-xs font-light space-y-2">
              <li>Home</li>
              <li>About Us</li>
              <li>Contact Us</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold">Get in Touch</h2> <br />
            <ul className="text-xs font-light space-y-2">
              <li>0987654321</li>
              <li>prescripto@gmail.com</li>
            </ul>
          </div>
        </div>
      </div>

      <hr />

      <p className="text-xs font-extralight text-center py-4">
        Copyright 2025 Sahana-All rights reserved
      </p>
    </div>
  );
};

export default Footer;
