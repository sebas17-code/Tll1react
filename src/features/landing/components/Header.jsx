
import React from "react";
import { NavLink } from "react-router-dom";

// Cerrar el menú móvil después de navegar
const closeNavbarDrawer = () => {
  const drawer = document.getElementById("navbarDrawer");

  if (drawer instanceof HTMLDialogElement && drawer.open) {
    drawer.close();
  }
};

export const Header = () => {
  const navLinkClass = ({ isActive }) =>
    `nav-link text-uppercase fw-semibold px-3 py-2 rounded-2 ${
      isActive ? "active fg-warning" : "fg-white"
    }`;

  const navLinkStyle = ({ isActive }) => ({
    color: isActive ? "#FACC15" : "#FFFFFF",
    borderBottom: isActive
      ? "2px solid #FACC15"
      : "2px solid transparent",
  });

  return (
    <header className="sticky-top">
      <nav
        className="navbar md:navbar-expand border-bottom border-secondary shadow-sm"
        data-bs-theme="dark"
        style={{
          backgroundColor: "#111827",
          color: "#FFFFFF",
        }}
      >
        <div className="container-fluid px-3 px-md-4">

          {/* Marca */}
          <NavLink
            className="navbar-brand fw-bolder text-uppercase d-flex align-items-center gap-2"
            to="/"
            onClick={closeNavbarDrawer}
          >
            <span className="fg-white">RETROKITS</span>
            <span style={{ color: "#FACC15" }}>FC</span>
          </NavLink>

          {/* Botón del menú móvil */}
          <button
            className="btn-icon navbar-toggler rounded-2 border border-secondary"
            type="button"
            data-bs-toggle="drawer"
            data-bs-target="#navbarDrawer"
            aria-controls="navbarDrawer"
            aria-expanded="false"
            aria-label="Abrir navegación"
          >
            <span
              className="navbar-toggler-icon"
              aria-hidden="true"
            ></span>
          </button>

          {/* Menú lateral */}
          <dialog
            className="drawer drawer-end"
            tabIndex="-1"
            id="navbarDrawer"
            aria-labelledby="navbarDrawerLabel"
            data-bs-theme="dark"
            style={{
              backgroundColor: "#111827",
              color: "#FFFFFF",
            }}
          >
            {/* Encabezado del menú */}
            <div className="drawer-header border-bottom border-secondary p-3">

              <h5
                className="drawer-title fw-bold text-uppercase mb-0"
                id="navbarDrawerLabel"
              >
                RETROKITS <span style={{ color: "#FACC15" }}>FC</span>
              </h5>

              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="drawer"
                aria-label="Cerrar menú"
              ></button>

            </div>

            <div className="drawer-body p-3 mb-2 md:mb-0">

              {/* Navegación principal */}
              <ul className="nav navbar-nav me-auto gap-2">

                <li className="nav-item">
                  <NavLink
                    to="/"
                    end
                    className={navLinkClass}
                    style={navLinkStyle}
                    onClick={closeNavbarDrawer}
                  >
                    Inicio
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink
                    to="/login"
                    className={navLinkClass}
                    style={navLinkStyle}
                    onClick={closeNavbarDrawer}
                  >
                    Iniciar sesión
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink
                    to="/register"
                    className={navLinkClass}
                    style={navLinkStyle}
                    onClick={closeNavbarDrawer}
                  >
                    Registrarse
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink
                    to="/api"
                    className={navLinkClass}
                    style={navLinkStyle}
                    onClick={closeNavbarDrawer}
                  >
                    API
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink
                    to="/props"
                    className={navLinkClass}
                    style={navLinkStyle}
                    onClick={closeNavbarDrawer}
                  >
                    Props
                  </NavLink>
                </li>

                {/* Categorías */}
                <li className="nav-item">

                  <button
                    className="nav-link text-uppercase fw-semibold fg-white"
                    type="button"
                    data-bs-toggle="menu"
                    aria-expanded="false"
                    aria-controls="categoriesMenu"
                  >
                    Categorías
                  </button>

                  <div
                    className="menu border border-secondary shadow-lg"
                    id="categoriesMenu"
                    style={{
                      backgroundColor: "#1F2937",
                    }}
                  >
                    <a className="menu-item" href="#">
                      Camisetas de los 90s
                    </a>

                    <a className="menu-item" href="#">
                      Selecciones históricas
                    </a>

                    <hr className="menu-divider" />

                    <a className="menu-item" href="#">
                      Botines y accesorios retro
                    </a>
                  </div>

                </li>

              </ul>

              {/* Buscador */}
              <form
                className="hstack gap-2 mt-3 mt-md-0"
                role="search"
                onSubmit={(event) => event.preventDefault()}
              >
                <input
                  className="form-control border-secondary rounded-0"
                  type="search"
                  placeholder="Buscar camisetas..."
                  aria-label="Buscar productos"
                  style={{
                    backgroundColor: "#0B1220",
                    color: "#FFFFFF",
                  }}
                />

                <button
                  className="btn-solid theme-secondary rounded-0 px-3"
                  type="submit"
                  title="Buscar"
                  aria-label="Buscar"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="7"></circle>
                    <path d="m20 20-4-4"></path>
                  </svg>
                </button>
              </form>

            </div>
          </dialog>

        </div>
      </nav>
    </header>
  );
};
