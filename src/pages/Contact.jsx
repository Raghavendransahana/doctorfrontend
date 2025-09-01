import React from "react";
import { assets } from "../assets/assets_frontend/assets";

const Contact = () => {
  return (
    <div>
      <p className="text-center text-3xl font-light">
        Contact <b>US</b>
      </p>
      <div className="flex justify-between items-start space-x-4 mt-8">
        <div className="w-1/3">
          <img src={assets.contact_image} alt="" />
        </div>
        <div className="w-2/3">
          <b>Our OFFICE</b> <br /><br />54709 Willms Station <br /> Suite 350, Washington, USA <br /> <br />Tel: (415)
          555‑0132 <br />Email: greatstackdev@gmail.com <br /><br /><b>Careers at PRESCRIPTO </b><br />Learn
          more about our teams and job openings <br /><br /><br /><br />

          <button className="p-2 border rounded-xl">Explore jobs</button>
        </div>
        
      </div>
    </div>
  );
};

export default Contact;
