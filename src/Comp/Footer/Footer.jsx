import React from "react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <>
      <div className={`footBackground py-5`}>
        <div className={`container-fluid p-5`}>
          <div className="row text-center text-light">
            <div className="col-4">
              <h3>LOCATION</h3>
              <p>2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>
            <div className="col-4">
              <div>
                <h3>AROUND THE WEB</h3>
                <div className="icons d-flex justify-content-center align-items-center mt-2 gap-2">
                  <div className={` ${styles.icon} p-2`}>
                    <i className={`fa-brands fa-facebook text-center`} />
                  </div>
                  <div className={` ${styles.icon} p-2`}>
                    <i className={`fa-brands fa-twitter text-center`} />
                  </div>
                  <div className={` ${styles.icon} p-2`}>
                    <i className={`fa-brands fa-linkedin-in text-center`} />
                  </div>
                  <div className={` ${styles.icon} p-2`}>
                    <i className={`fa-solid fa-globe text-center`} />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-4">
              <div>
                <h3>ABOUT FREELANCER</h3>
                <p>
                  Freelance is a free to use, licensed Bootstrap theme created
                  by Route
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`${styles.footBackground2} text-center py-3 text-light`}>
        <p >Copyright © Your Website 2021</p>
      </div>
    </>
  );
}
