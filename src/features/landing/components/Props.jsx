
import React from 'react';

// Obtener imagen desde Imgur (URLs originales)

function getImageUrl(person, size = "s") {
  return (
    "https://react.dev/images/docs/scientists/" +
    person.imageId +
    size +
    ".jpg"
  );
}


// Componente Avatar
function Avatar({ person, size }) {
  return (
    <img
      src={getImageUrl(person)}
      alt={person.name}
      width={size}
      height={size}
      className="object-fit-cover rounded-circle"
      style={{
        border: "3px solid #2563EB"
      }}
    />
  );
}

// Página Props
export const Props = () => {

  const people = [
    {
      name: "Katsuko Saruhashi",
      imageId: "YfeOqp2"
    },
    {
      name: "Aklilu Lemma",
      imageId: "OKS67lh"
    },
    {
      name: "Lin Lanying",
      imageId: "1bX5QH6"
    }
  ];

  return (
    <main
      className="container-fluid py-5 min-vh-100"
      style={{
        backgroundColor: "#111827",
        color: "#FFFFFF"
      }}
    >

      <div className="container">

        <header className="text-center mb-5">

          <span
            className="badge rounded-pill px-3 py-2 mb-3"
            style={{
              backgroundColor: "#2563EB",
              color: "#FFFFFF"
            }}
          >
            RETROKITS FC
          </span>

          <h2 className="fw-bold text-uppercase display-5">
            EJEMPLO DE{" "}
            <span style={{ color: "#FACC15" }}>
              PROPS
            </span>
          </h2>

          <p style={{ color: "#38BDF8" }}>
            COMPONENTES Y PROPIEDADES EN REACT
          </p>

          <hr
            className="mx-auto"
            style={{
              width: "150px",
              border: "2px solid #2563EB"
            }}
          />

        </header>

        <div className="d-flex flex-row justify-content-center align-items-stretch gap-4 flex-wrap">

          {people.map((person) => (
            <div
              className="card text-center p-4 shadow-lg"
              style={{
                backgroundColor: "#1F2937",
                border: "1px solid #2563EB",
                borderRadius: "12px",
                width: "100%",
                maxWidth: "280px"
              }}
              key={person.imageId}
            >

              <div className="card-body">

                <Avatar person={person} size={120} />

                <h5
                  className="mt-4 fw-bold"
                  style={{ color: "#FACC15" }}
                >
                  {person.name}
                </h5>

                <p
                  className="small mb-0"
                  style={{ color: "#CBD5E1" }}
                >
                  Componente Avatar
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>

    </main>
  );
};
