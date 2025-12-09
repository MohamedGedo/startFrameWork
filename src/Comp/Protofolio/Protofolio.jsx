import React, { useState } from "react";
import styles from "./Protofolio.module.css";
import photo1 from "../../assets/poert1.png";
import photo2 from "../../assets/port2.png";
import photo3 from "../../assets/port3.png";

export default function Protofolio() {
  const [selectedimg, setselectedimg] = useState(null);
  const [show, setShow] = useState(false);
  return (
    <>
      <div className="z-2 container d-flex flex-column p-5 my-5">
        <h2
          className={` pt-5 title text-center font text-uppercase ${styles.text_title}`}
        >
          portfolio component
        </h2>
        <div className="lines d-flex justify-content-center align-items-center mt-2">
          <div className={`line ${styles.line_color} me-3`}></div>
          <i className={`fa-solid fa-star ${styles.text_title}`}></i>
          <div className={`line ${styles.line_color} ms-3`}></div>
        </div>
        <div className="row row-cols-1 row-cols-md-3 g-5 pt-4">
          <div className="col">
            <div
              className={`${styles.imggroup} imggroup position-relative`}
              onClick={() => {
                setselectedimg(photo1);
                setShow(true);
              }}
            >
              <div className="card  rounded-3 ">
                <img
                  src={photo1}
                  className="card-img-top rounded-3 "
                  alt="..."
                />
              </div>
              <div
                className={`d-flex justify-content-center align-items-center position-absolute top-0 start-0 w-100 h-100 po ${styles.overlay}`}
              >
                <i className="fa fa-plus text-white fa-6x"></i>
              </div>
            </div>
          </div>
          <div className="col">
            <div
              className={`${styles.imggroup} imggroup position-relative`}
              onClick={() => {
                setselectedimg(photo2);
                setShow(true);
              }}
            >
              <div className="card  rounded-3 ">
                <img
                  src={photo2}
                  className="card-img-top rounded-3 "
                  alt="..."
                />
              </div>
              <div
                className={`d-flex justify-content-center align-items-center position-absolute top-0 start-0 w-100 h-100 po ${styles.overlay}`}
              >
                <i className="fa fa-plus text-white fa-6x"></i>
              </div>
            </div>
          </div>
          <div className="col">
            <div
              className={`${styles.imggroup} imggroup position-relative`}
              onClick={() => {
                setselectedimg(photo3);
                setShow(true);
              }}
            >
              <div className="card  rounded-3 ">
                <img
                  src={photo3}
                  className="card-img-top rounded-3 "
                  alt="..."
                />
              </div>
              <div
                className={`d-flex justify-content-center align-items-center position-absolute top-0 start-0 w-100 h-100 po ${styles.overlay}`}
              >
                <i className="fa fa-plus text-white fa-6x"></i>
              </div>
            </div>
          </div>
          <div className="col">
            <div
              className={`${styles.imggroup} imggroup position-relative`}
              onClick={() => {
                setselectedimg(photo1);
                setShow(true);
              }}
            >
              <div className="card  rounded-3 ">
                <img
                  src={photo1}
                  className="card-img-top rounded-3 "
                  alt="..."
                />
              </div>
              <div
                className={`d-flex justify-content-center align-items-center position-absolute top-0 start-0 w-100 h-100 po ${styles.overlay}`}
              >
                <i className="fa fa-plus text-white fa-6x"></i>
              </div>
            </div>
          </div>
          <div className="col">
            <div
              className={`${styles.imggroup} imggroup position-relative`}
              onClick={() => {
                setselectedimg(photo2);
                setShow(true);
              }}
            >
              <div className="card  rounded-3 ">
                <img
                  src={photo2}
                  className="card-img-top rounded-3 "
                  alt="..."
                />
              </div>
              <div
                className={`d-flex justify-content-center align-items-center position-absolute top-0 start-0 w-100 h-100 po ${styles.overlay}`}
              >
                <i className="fa fa-plus text-white fa-6x"></i>
              </div>
            </div>
          </div>
          <div className="col">
            <div
              className={`${styles.imggroup} imggroup position-relative`}
              onClick={() => {
                setselectedimg(photo3);
                setShow(true);
              }}
            >
              <div className="card  rounded-3 ">
                <img
                  src={photo3}
                  className="card-img-top rounded-3 "
                  alt="..."
                />
              </div>
              <div
                className={`d-flex justify-content-center align-items-center position-absolute top-0 start-0 w-100 h-100 po ${styles.overlay}`}
              >
                <i className="fa fa-plus text-white fa-6x"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`${
          show ? "position-fixed" : "d-none"
        }  d-flex justify-content-center align-items-center ${styles.slider}`}
        onClick={() => setShow(false)}
      >
        <div
          className={`${styles.slider_item} px-3 text-center`}
          onClick={(e) => e.stopPropagation()}
        >
          <img src={selectedimg} alt="" className="w-50" />
        </div>
      </div>
    </>
  );
}
