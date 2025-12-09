import React from "react";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <>
      <div className="container vh-100 d-flex flex-column p-5 my-5">
        <h2
          className={` pt-5 title text-center font text-uppercase ${styles.text_title}`}
        >
          contact section
        </h2>
        <div className="lines d-flex justify-content-center align-items-center mt-2">
          <div className={`line ${styles.line_color} me-3`}></div>
          <i className={`fa-solid fa-star ${styles.text_title}`}></i>
          <div className={`line ${styles.line_color} ms-3`}></div>
        </div>
        <div className="row my-5 px-5">
          <div className="col-10 offset-1 d-flex flex-column align-items-center p-5 gap-5 mb-5">
            <input
              type="text"
              placeholder="userName"
              className="form-control w-100 border-0 border-bottom"
            />
            <input
              type="text"
              placeholder="userAge"
              className="form-control w-100 border-0 border-bottom"
            />
            <input
              type="email"
              placeholder="userEmail"
              className="form-control w-100 border-0 border-bottom"
            />
            <input
              type="password"
              placeholder="userPassword"
              className="form-control w-100 border-0 border-bottom"
            />
            <button
              className={`btn text-light ${styles.submitBtn} align-self-start`}
            >
              send Message
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
