
import React from 'react';

export const Main = () => {
  const featuredProducts = [
    {
      id: 1,
      title: "Alemania 1990",
      price: "$85.00",
      image: `${import.meta.env.BASE_URL}Alemania.jpg`,
      year: "1990",
      country: "ALEMANIA",
      description: "Una camiseta histórica de los campeones del mundo."
    },
    {
      id: 2,
      title: "Argentina 1986",
      price: "$90.00",
      image: `${import.meta.env.BASE_URL}Argentina.jpg`,
      year: "1986",
      country: "ARGENTINA",
      description: "Una pieza inolvidable de la historia del fútbol."
    },
    {
      id: 3,
      title: "Brasil 1994",
      price: "$80.00",
      image: `${import.meta.env.BASE_URL}Brasil.jpg`,
      year: "1994",
      country: "BRASIL",
      description: "El estilo clásico de una selección legendaria."
    }
  ];

  const colors = {
    background: "#111827",
    backgroundDark: "#0B1220",
    card: "#1F2937",
    yellow: "#FACC15",
    white: "#FFFFFF",
    secondary: "#CBD5E1",
    border: "#374151"
  };

  return (
    <main
      className="min-vh-100"
      style={{
        backgroundColor: colors.background,
        color: colors.white
      }}
    >

      {/* PORTADA PRINCIPAL */}
      <section
        className="py-5 border-bottom"
        style={{
          background: `linear-gradient(135deg, ${colors.backgroundDark}, ${colors.background})`,
          borderColor: colors.yellow,
          borderBottomWidth: "3px"
        }}
      >
        <div className="container py-5">
          <div className="row align-items-center justify-content-center">

            <div className="col-12 md:col-10 lg:col-9 text-center">

              <span
                className="d-inline-block rounded-pill px-3 py-2 mb-4 fw-bold text-uppercase small"
                style={{
                  backgroundColor: colors.yellow,
                  color: colors.background
                }}
              >
                Fútbol de otra época
              </span>

              <h1
                className="display-1 fw-bolder text-uppercase mb-4"
                style={{
                  color: colors.white,
                  letterSpacing: "-2px"
                }}
              >
                EL FÚTBOL ES
                <span
                  className="d-block"
                  style={{ color: colors.yellow }}
                >
                  ETERNO.
                </span>
              </h1>

              <p
                className="fs-5 fw-semibold text-uppercase mb-3"
                style={{ color: colors.yellow }}
              >
                CAMISETAS RETRO · HISTORIAS · LEYENDAS
              </p>

              <p
                className="lead mx-auto mb-5"
                style={{
                  color: colors.secondary,
                  maxWidth: "650px",
                  lineHeight: "1.8"
                }}
              >
                Revive las mejores épocas del fútbol.
                Encuentra camisetas clásicas de selecciones
                que marcaron la historia y nunca pasan de moda.
              </p>

              <a
                href="#tienda"
                className="btn btn-lg rounded-2 fw-bold text-uppercase px-4 py-3"
                style={{
                  backgroundColor: colors.yellow,
                  color: colors.background,
                  border: `2px solid ${colors.yellow}`,
                  textDecoration: "none"
                }}
              >
                Explorar colección →
              </a>

            </div>
          </div>

          {/* INDICADOR INFERIOR */}
          <div className="text-center mt-5">
            <span
              className="small text-uppercase fw-bold"
              style={{
                color: colors.secondary,
                letterSpacing: "4px"
              }}
            >
              RETROKITS FC
            </span>
          </div>
        </div>
      </section>

      {/* COLECCIÓN DESTACADA */}
      <section
        id="tienda"
        className="container py-5"
      >

        {/* TÍTULO DE COLECCIÓN */}
        <div className="d-flex justify-content-between align-items-end flex-wrap gap-3 mb-5">

          <div>
            <span
              className="d-inline-block rounded-pill px-3 py-2 mb-3 small fw-bold text-uppercase"
              style={{
                backgroundColor: colors.yellow,
                color: colors.background
              }}
            >
              Nuestra selección
            </span>

            <h2
              className="display-5 fw-bolder text-uppercase mb-2"
              style={{ color: colors.white }}
            >
              COLECCIÓN RETRO
            </h2>

            <p
              className="mb-0"
              style={{ color: colors.secondary }}
            >
              Camisetas que hicieron historia.
            </p>
          </div>

          <span
            className="fw-bold font-monospace"
            style={{ color: colors.yellow }}
          >
            1986 — 1994
          </span>

        </div>

        {/* TARJETAS DE PRODUCTOS */}
        <div className="row row-cols-1 md:row-cols-2 lg:row-cols-3 g-4">

          {featuredProducts.map((product) => (

            <div className="col" key={product.id}>

              <article
                className="card h-100 overflow-hidden shadow-lg rounded-3"
                style={{
                  backgroundColor: colors.card,
                  border: `1px solid ${colors.border}`
                }}
              >

                {/* IMAGEN */}
                <div className="position-relative">

                  <img
                    src={product.image}
                    alt={`Camiseta retro ${product.title}`}
                    className="card-img-top"
                    loading="lazy"
                    style={{
                      width: "100%",
                      height: "260px",
                      objectFit: "cover"
                    }}
                  />

                  <span
                    className="position-absolute top-0 start-0 m-3 rounded-pill px-3 py-2 fw-bold small"
                    style={{
                      backgroundColor: colors.yellow,
                      color: colors.background
                    }}
                  >
                    EDICIÓN RETRO
                  </span>

                  <span
                    className="position-absolute bottom-0 end-0 m-3 rounded-2 px-3 py-2 fw-bold"
                    style={{
                      backgroundColor: colors.backgroundDark,
                      color: colors.yellow
                    }}
                  >
                    {product.year}
                  </span>

                </div>

                {/* INFORMACIÓN */}
                <div className="card-body p-4 d-flex flex-column">

                  <p
                    className="small fw-bold font-monospace mb-2"
                    style={{ color: colors.yellow }}
                  >
                    SELECCIÓN / {product.country}
                  </p>

                  <h3
                    className="card-title fs-4 fw-bolder text-uppercase"
                    style={{ color: colors.white }}
                  >
                    {product.title}
                  </h3>

                  <p
                    className="small mb-4"
                    style={{ color: colors.secondary }}
                  >
                    {product.description}
                  </p>

                  <hr
                    className="mt-auto"
                    style={{ borderColor: colors.border }}
                  />

                  <div className="d-flex justify-content-between align-items-center pt-2">

                    <div>
                      <span
                        className="d-block small text-uppercase fw-semibold mb-1"
                        style={{ color: colors.secondary }}
                      >
                        Precio
                      </span>

                      <span
                        className="fs-3 fw-bolder"
                        style={{ color: colors.yellow }}
                      >
                        {product.price}
                      </span>
                    </div>

                    <span
                      className="rounded-2 px-3 py-2 fw-bold"
                      style={{
                        backgroundColor: colors.backgroundDark,
                        color: colors.yellow
                      }}
                    >
                      #{product.id.toString().padStart(2, "0")}
                    </span>

                  </div>

                </div>
              </article>

            </div>

          ))}

        </div>
      </section>

      {/* MENSAJE FINAL */}
      <section
        className="py-5 border-top"
        style={{
          backgroundColor: colors.backgroundDark,
          borderColor: colors.yellow
        }}
      >
        <div className="container text-center py-4">

          <span
            className="small fw-bold text-uppercase mb-3 d-block"
            style={{
              color: colors.yellow,
              letterSpacing: "3px"
            }}
          >
            RETROKITS FC
          </span>

          <h2
            className="display-5 fw-bolder text-uppercase"
            style={{ color: colors.white }}
          >
            LAS LEYENDAS
            <span
              className="d-block"
              style={{ color: colors.yellow }}
            >
              NUNCA MUEREN.
            </span>
          </h2>

          <p
            className="mt-3 mb-0"
            style={{ color: colors.secondary }}
          >
            Viste la historia. Representa tu pasión.
          </p>

        </div>
      </section>

    </main>
  );
};
