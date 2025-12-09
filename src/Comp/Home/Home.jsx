import React from "react";
import avatar from "../../assets/avataaars.svg";

export default function Home() {
  return (
    <div className="mainBackground d-flex justify-content-center align-items-center pt-5 min-vh-100">
      <div className="container">
        <div className="row flex-column align-items-center text-center">
          <div className="personimg w-75 mb-4">
            <img src={avatar} alt="avatar" className="w-25" />
          </div>
          <h2 className="font text-uppercase text-light title">
            start Framework
          </h2>
          <div className="lines d-flex justify-content-center align-items-center mt-2">
            <div className="line me-3"></div>
            <i className="fa-solid fa-star text-light"></i>
            <div className="line ms-3"></div>
          </div>
          <p className="mt-3 text-light ">
            Graphic Artist - Web Designer - Illustrator
          </p>
        </div>
      </div>
    </div>
  );
}
