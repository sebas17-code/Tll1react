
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

export const Login = () => {
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Iniciando sesión...');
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
              aria-labelledby="login-title"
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
                    RETRO FOOTBALL STORE
                  </span>

                  <h1
                    id="login-title"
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
                    TU PASIÓN, TU HISTORIA.
                  </p>

                  <p
                    className="small mb-0"
                    style={{ color: COLORS.secondary, lineHeight: 1.7 }}
                  >
                    Ingresa al vestuario para consultar tus pedidos
                    y guardar tus camisetas favoritas.
                  </p>

                </header>

                {/* FORMULARIO */}
                <form
                  onSubmit={handleSubmit}
                  aria-label="Formulario de inicio de sesión"
                >

                  {/* CORREO */}
                  <div className="mb-4">
                    <label
                      htmlFor="loginEmail"
                      className="form-label fw-bold text-uppercase small"
                      style={{ color: COLORS.lightBlue }}
                    >
                      Correo electrónico
                    </label>

                    <input
                      type="email"
                      className="form-control form-control-lg"
                      id="loginEmail"
                      name="email"
                      placeholder="correo@ejemplo.com"
                      required
                      autoComplete="email"
                      style={inputStyle}
                    />
                  </div>

                  {/* CONTRASEÑA */}
                  <div className="mb-3">
                    <label
                      htmlFor="loginPassword"
                      className="form-label fw-bold text-uppercase small"
                      style={{ color: COLORS.lightBlue }}
                    >
                      Contraseña
                    </label>

                    <input
                      type="password"
                      className="form-control form-control-lg"
                      id="loginPassword"
                      name="password"
                      placeholder="Ingresa tu contraseña"
                      required
                      autoComplete="current-password"
                      style={inputStyle}
                    />
                  </div>

                  {/* MANTENER SESIÓN */}
                  <div className="form-check mb-4">
                    <input
                      type="checkbox"
                      id="rememberMeCheck"
                      name="rememberMe"
                      className="form-check-input"
                      style={{ accentColor: COLORS.blue }}
                    />

                    <label
                      htmlFor="rememberMeCheck"
                      className="form-check-label small"
                      style={{ color: COLORS.secondary }}
                    >
                      Mantener mi sesión iniciada
                    </label>
                  </div>

                  {/* BOTÓN */}
                  <button
                    type="submit"
                    className="btn btn-lg w-100 fw-bolder text-uppercase py-3"
                    style={{
                      backgroundColor: COLORS.yellow,
                      color: COLORS.background,
                      border: `2px solid ${COLORS.yellow}`,
                      borderRadius: '8px',
                    }}
                  >
                    ENTRAR A LA CANCHA
                    <span aria-hidden="true"> →</span>
                  </button>

                  {/* ENLACES */}
                  <div
                    className="mt-4 pt-4 text-center"
                    style={{ borderTop: `1px solid ${COLORS.border}` }}
                  >

                    <div className="mb-4">
                      <p
                        className="small mb-2"
                        style={{ color: COLORS.secondary }}
                      >
                        ¿Problemas para ingresar?
                      </p>

                      <Link
                        to="/forgot-password"
                        className="fw-bold text-decoration-none small"
                        style={{ color: COLORS.lightBlue }}
                      >
                        OLVIDÉ MI CONTRASEÑA
                      </Link>
                    </div>

                    <div>
                      <p
                        className="small mb-2"
                        style={{ color: COLORS.secondary }}
                      >
                        ¿Todavía no tienes equipo?
                      </p>

                      <Link
                        to="/register"
                        className="fw-bold text-decoration-none text-uppercase"
                        style={{ color: COLORS.yellow }}
                      >
                        FICHAR AHORA · REGISTRARSE
                      </Link>
                    </div>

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
