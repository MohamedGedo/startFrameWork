import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Nav() {
  return (
    <>
      <nav
        className={
          "navbar navbar-expand-lg bg-body-tertiary navBackground p-4 fixed-top"
        }
      >
        <div className="container">
          <Link
            className="navbar-brand text-light fa-2x font text-uppercase"
            to=""
          >
            Start Framework
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-3">
              <li className="nav-item">
                <NavLink
                  className="nav-link font text-uppercase text-light"
                  aria-current="page"
                  to="/about"
                >
                  about
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className="nav-link font text-uppercase text-light"
                  to="/protoflio"
                >
                  Protofolio
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className="nav-link font text-uppercase text-light"
                  to="/contact"
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
