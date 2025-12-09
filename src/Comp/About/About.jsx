import React from "react";

export default function About() {
  return (
    <div className="mainBackground d-flex justify-content-center align-items-center pt-5 min-vh-100">
      <div className="container mt-3 px-5 text-light ">
        <h2 className="title font text-uppercase text-light mb-3 text-center">
          about component
        </h2>
        <div className="lines d-flex justify-content-center align-items-center mb-3">
          <div className="line me-3"></div>
          <i className="fa-solid fa-star text-light"></i>
          <div className="line ms-3"></div>
        </div>
        <div className="row px-5">
          <div className="col-6">
            <p>
              Freelancer is a free bootstrap theme created by Route. The
              download includes the complete source files including HTML, CSS,
              and JavaScript as well as optional SASS stylesheets for easy
              customization.
            </p>
          </div>
          <div className="col-6">
            <p>
              Freelancer is a free bootstrap theme created by Route. The
              download includes the complete source files including HTML, CSS,
              and JavaScript as well as optional SASS stylesheets for easy
              customization.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
