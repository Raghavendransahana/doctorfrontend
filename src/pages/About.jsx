import React from "react";
import { assets } from "../assets/assets_frontend/assets";

const About = () => {
  const choose = [
    {
      heading: "EFFICIENCY",
      content:
        "Streamlined appointment scheduling that fits into your busy lifestyle.",
    },
    {
      heading: "CONVENIENCE",
      content:
        "Access to a network of trusted healthcare professionals in your area",
    },
    {
      heading: "PERSONALIZATION",
      content:
        "Trailer recommendation and reminders help you stay on top of your healthcare and support",
    },
  ];
  return (
    <>
      <p className="text-center  text-2xl mb-9 ">
        About <span className="font-bold">US</span>{" "}
      </p>
      <div className="flex justify-between items-start  space-x-5">
        <div className="h-108 w-1/3 rounded">
          <img className="rounded-2xl" src={assets.about_image} alt="" />
        </div>
        <div className="w-2/3 poppins-light">
          Welcome to Prescripto, your trusted partner in managing your
          healthcare needs conveniently and efficiently. At Prescripto, we
          understand the challenges individuals face when it comes to scheduling
          doctor appointments and managing their health records.
          <br />
          <br />
          Prescripto is committed to excellence in healthcare technology. We
          continuously strive to enhance our platform, integrating the latest
          advancements to improve user experience and deliver superior service.
          Whether you're booking your first appointment or managing ongoing
          care, Prescripto is here to support you every step of the way.
          <br />
          <br />
          <span className="block font-medium">
            <b>Our Vision</b>
          </span>
          <br />
          Our vision at Prescripto is to create a seamless healthcare experience
          for every user. We aim to bridge the gap between patients and
          healthcare providers, making it easier for you to access the care you
          need, when you need it.
        </div>
      </div>
      <div>
        <p className="text-center font-bold mb-8">
          Why <span>CHOOSE US?</span>
        </p>
        <div className="flex justify-between items-center">
        {choose.map((item, idx) => (
            <div className="border p-7 m-4 hover:shadow-2xl border-b-blue-800 ">
              <p>{item.heading}</p>
              <p>{item.content}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default About;
