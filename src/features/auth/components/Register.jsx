
import React from 'react';
import { Link } from 'react-router-dom';

const COLORS = {
  background: '#111827',
  backgroundDark: '#0B1220',
  card: '#1F2937',
  yellow: '#FACC15',
  blue: '#2563EB',
  lightBlue: '#38BDF8',
  white: '#FFFFFF',
  secondary: '#CBD5E1',
  border: '#374151',
};

const inputStyle = {
  backgroundColor: COLORS.backgroundDark,
  color: COLORS.white,
  border: `1px solid ${COLORS.border}`,
  borderRadius: '8px',
  minHeight: '52px',
};

export const Register = () => {
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Formulario enviado correctamente');
  };

  return (
    <main
      data-bs-theme="dark"
      className="d-flex align-items-center py-5"
      style={{
        minHeight: '100vh',
        background: `
          radial-gradient(
            circle at 15% 20%,
            rgba(37, 99, 235, 0.20),
            transparent 35%
          ),
          radial-gradient(
            circle at 85% 80%,
            rgba(56, 189, 248, 0.10),
            transparent 35%
          ),
          ${COLORS.background}
        `,
      }}
    >
      <div className="container py-3">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5">

            <section
              className="card shadow-lg overflow-hidden"
              aria-labelledby="register-title"
              style={{
                backgroundColor: COLORS.card,
                border: `1px solid ${COLORS.border}`,
                borderTop: `4px solid ${COLORS.blue}`,
                borderRadius: '16px',
              }}
            >
              <div className="card-body p-4 p-sm-5">

                {/* IDENTIDAD DE MARCA */}
                <header className="text-center mb-4">

                  <span
                    className="d-inline-block rounded-pill px-3 py-2 small fw-bold text-uppercase mb-3"
                    style={{
                      backgroundColor: COLORS.blue,
                      color: COLORS.white,
                      letterSpacing: '1px',
                    }}
                  >
                    ÚNETE AL EQUIPO
                  </span>

                  <h1
                    id="register-title"
                    className="display-5 fw-bolder text-uppercase mb-2"
                    style={{ color: COLORS.white }}
                  >
                    RETROKITS
                    <span style={{ color: COLORS.yellow }}> FC</span>
                  </h1>

                  <p
                    className="fw-bold text-uppercase small mb-3"
                    style={{ color: COLORS.lightBlue }}
                  >
                    UNA PASIÓN QUE NOS UNE.
                  </p>

                  <p
                    className="small mb-0"
                    style={{ color: COLORS.secondary, lineHeight: 1.7 }}
                  >
                    Crea tu cuenta de aficionado y guarda tus
                    camisetas históricas favoritas.
                  </p>

                </header>

                {/* FORMULARIO */}
                <form
                  onSubmit={handleSubmit}
                  className="d-flex flex-column gap-3"
                  aria-label="Formulario de registro"
                >

                  {/* NOMBRE */}
                  <div>
                    <label
                      htmlFor="register-name"
                      className="form-label fw-bold text-uppercase small"
                      style={{ color: COLORS.lightBlue }}
                    >
                      Nombre completo
                    </label>

                    <input
                      id="register-name"
                      name="name"
                      type="text"
                      className="form-control form-control-lg"
                      placeholder="Juan Pérez"
                      autoComplete="name"
                      required
                      maxLength={100}
                      style={inputStyle}
                    />
                  </div>

                  {/* CORREO */}
                  <div>
                    <label
                      htmlFor="register-email"
                      className="form-label fw-bold text-uppercase small"
                      style={{ color: COLORS.lightBlue }}
                    >
                      Correo electrónico
                    </label>

                    <input
                      id="register-email"
                      name="email"
                      type="email"
                      className="form-control form-control-lg"
                      placeholder="correo@ejemplo.com"
                      autoComplete="email"
                      required
                      style={inputStyle}
                    />
                  </div>

                  {/* CONTRASEÑA */}
                  <div>
                    <label
                      htmlFor="register-password"
                      className="form-label fw-bold text-uppercase small"
                      style={{ color: COLORS.lightBlue }}
                    >
                      Contraseña
                    </label>

                    <input
                      id="register-password"
                      name="password"
                      type="password"
                      className="form-control form-control-lg"
                      placeholder="Mínimo 8 caracteres"
                      autoComplete="new-password"
                      minLength={8}
                      required
                      aria-describedby="register-password-help"
                      style={inputStyle}
                    />

                    <small
                      id="register-password-help"
                      className="d-block mt-2"
                      style={{ color: COLORS.secondary }}
                    >
                      Utiliza al menos 8 caracteres.
                    </small>
                  </div>

                  {/* BOTÓN */}
                  <button
                    type="submit"
                    className="btn btn-lg w-100 fw-bolder text-uppercase py-3 mt-2"
                    style={{
                      backgroundColor: COLORS.yellow,
                      color: COLORS.background,
                      border: `2px solid ${COLORS.yellow}`,
                      borderRadius: '8px',
                    }}
                  >
                    COMPLETAR FICHAJE
                    <span aria-hidden="true"> →</span>
                  </button>

                  {/* ACCESO A LOGIN */}
                  <div
                    className="text-center mt-3 pt-4"
                    style={{ borderTop: `1px solid ${COLORS.border}` }}
                  >
                    <p
                      className="small mb-2"
                      style={{ color: COLORS.secondary }}
                    >
                      ¿Ya tienes cuenta?
                    </p>

                    <Link
                      to="/login"
                      className="fw-bold text-decoration-none text-uppercase"
                      style={{ color: COLORS.lightBlue }}
                    >
                      INICIA SESIÓN AQUÍ
                    </Link>
                  </div>

                  {/* VOLVER */}
                  <div className="text-center mt-2">
                    <Link
                      to="/"
                      className="small fw-bold text-decoration-none text-uppercase"
                      style={{ color: COLORS.yellow }}
                    >
                      ← VOLVER AL INICIO
                    </Link>
                  </div>

                </form>

              </div>
            </section>

            <footer className="text-center mt-4">
              <p
                className="small font-monospace text-uppercase mb-0"
                style={{ color: COLORS.secondary }}
              >
                RETROKITS FC © 2026
              </p>
            </footer>

          </div>
        </div>
      </div>
    </main>
  );
};
