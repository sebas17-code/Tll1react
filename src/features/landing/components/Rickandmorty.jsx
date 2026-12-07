
import { useEffect, useState } from 'react';

export const Rickandmorty = () => {
  const [characters, setCharacters] = useState([]);
  const [search, setSearch] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // BUSCADOR AUTOMÁTICO
  useEffect(() => {
    const timeout = setTimeout(() => {
      setSearchQuery(search.trim());
    }, 300);

    return () => clearTimeout(timeout);
  }, [search]);

  // CONSUMIR API
  useEffect(() => {
    const controller = new AbortController();

    async function getCharacters() {
      setLoading(true);
      setError('');

      try {
        const params = new URLSearchParams();

        params.set('page', page);

        if (searchQuery) {
          params.set('name', searchQuery);
        }

        const response = await fetch(
          `https://rickandmortyapi.com/api/character/?${params.toString()}`,
          { signal: controller.signal }
        );

        if (response.status === 404) {
          setCharacters([]);
          setInfo(null);
          setError('No se encontraron personajes.');
          return;
        }

        if (!response.ok) {
          throw new Error('Error al consultar la API');
        }

        const data = await response.json();

        setCharacters(data.results);
        setInfo(data.info);

      } catch (error) {
        if (error.name !== 'AbortError') {
          setCharacters([]);
          setInfo(null);
          setError('No se pudo conectar con la API.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    getCharacters();

    return () => controller.abort();
  }, [searchQuery, page]);

  const busy = loading || search.trim() !== searchQuery;

  return (
    <main
      data-bs-theme="dark"
      className="min-vh-100 py-4"
      style={{
        backgroundColor: '#111827',
        color: '#FFFFFF'
      }}
    >

      <div className="container-fluid px-3 px-lg-5">

        {/* ENCABEZADO */}
        <header className="text-center mb-5">

          <span
            className="badge rounded-0 px-3 py-2"
            style={{
              backgroundColor: '#2563EB',
              color: '#FFFFFF'
            }}
          >
          </span>

          <h1
            className="display-2 fw-bolder text-uppercase mt-3"
            style={{ color: '#38BDF8' }}
          >
            RICK & MORTY
          </h1>

          <p
            className="font-monospace text-uppercase"
            style={{ color: '#FACC15' }}
          >
            Explore the multiverse
          </p>

          <hr
            className="border opacity-75"
            style={{ borderColor: '#2563EB' }}
          />

        </header>

        {/* BUSCADOR */}
        <section className="row justify-content-center mb-5">

          <div className="col-12 sm:col-9 lg:col-6">

            <div
              className="card border border-2 rounded-0 shadow-lg"
              style={{
                backgroundColor: '#1F2937',
                borderColor: '#2563EB'
              }}
            >

              <div className="card-body p-3">

                <label
                  htmlFor="search"
                  className="form-label fw-bolder text-uppercase"
                  style={{ color: '#38BDF8' }}
                >
                  Buscar personaje
                </label>

                <input
                  id="search"
                  type="search"
                  className="form-control rounded-0"
                  placeholder="Escribe un nombre..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  style={{
                    backgroundColor: '#0B1220',
                    color: '#FFFFFF',
                    borderColor: '#2563EB'
                  }}
                />

              </div>
            </div>

          </div>
        </section>

        {/* RESULTADOS */}
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">

          <span
            className="fw-bolder small text-uppercase"
            style={{ color: '#38BDF8' }}
          >
            {busy
              ? 'Buscando personajes...'
              : info
                ? `${info.count} personajes encontrados`
                : 'Sin resultados'
            }
          </span>

          {info && (
            <span
              className="badge rounded-0 p-2"
              style={{
                backgroundColor: '#FACC15',
                color: '#111827'
              }}
            >
              PÁGINA {page} / {info.pages}
            </span>
          )}

        </div>

        {/* CARGANDO */}
        {busy && (
          <div className="text-center py-5">

            <div
              className="spinner-border"
              style={{ color: '#38BDF8' }}
              role="status"
            >
              <span className="visually-hidden">
                Cargando...
              </span>
            </div>

            <p
              className="mt-3 fw-bolder"
              style={{ color: '#38BDF8' }}
            >
              EXPLORANDO EL MULTIVERSO...
            </p>

          </div>
        )}

        {/* ERROR */}
        {!busy && error && (
          <div
            className="alert rounded-0 text-center"
            style={{
              backgroundColor: '#1F2937',
              color: '#FFFFFF',
              border: '1px solid #DC2626'
            }}
          >
            <h4 className="fw-bolder text-uppercase">
              Dimensión no encontrada
            </h4>
            {error}
          </div>
        )}

        {/* TARJETAS */}
        {!busy && !error && (

          <div className="row g-4">

            {characters.map((character, index) => {

              const margin =
                index % 3 === 1
                  ? 'lg:mt-3'
                  : index % 3 === 2
                    ? 'lg:mt-5'
                    : '';

              return (

                <div
                  className={`col-12 sm:col-6 lg:col-4 ${margin}`}
                  key={character.id}
                >

                  <article
                    className="card border border-2 rounded-0 shadow-lg h-100 overflow-hidden"
                    style={{
                      backgroundColor: '#1F2937',
                      borderColor: '#2563EB'
                    }}
                  >

                    <div className="row g-0 h-100">

                      {/* IMAGEN */}
                      <div className="col-5">

                        <img
                          src={character.image}
                          alt={character.name}
                          className="img-fluid w-100 h-100 object-fit-cover"
                          loading="lazy"
                        />

                      </div>

                      {/* INFORMACIÓN */}
                      <div className="col-7">

                        <div className="card-body p-3">

                          <h5
                            className="card-title fw-bolder text-uppercase"
                            style={{ color: '#38BDF8' }}
                          >
                            {character.name}
                          </h5>

                          <span
                            className="badge rounded-0"
                            style={{
                              backgroundColor:
                                character.status === 'Alive'
                                  ? '#198754'
                                  : character.status === 'Dead'
                                    ? '#DC2626'
                                    : '#FACC15',
                              color:
                                character.status === 'unknown'
                                  ? '#111827'
                                  : '#FFFFFF'
                            }}
                          >
                            {character.status}
                          </span>

                          <hr
                            className="opacity-75 my-3"
                            style={{ borderColor: '#2563EB' }}
                          />

                          <p className="small mb-2">
                            <strong style={{ color: '#FACC15' }}>
                              ESPECIE
                            </strong>
                            <br />
                            {character.species}
                          </p>

                          <p className="small mb-2">
                            <strong style={{ color: '#FACC15' }}>
                              TIPO
                            </strong>
                            <br />
                            {character.type || 'No especificado'}
                          </p>

                          <p className="small mb-0">
                            <strong style={{ color: '#FACC15' }}>
                              GÉNERO
                            </strong>
                            <br />
                            {character.gender}
                          </p>

                        </div>

                      </div>

                    </div>

                  </article>

                </div>

              );
            })}

          </div>

        )}

        {/* PAGINACIÓN */}
        {!busy && info && (

          <nav
            className="d-flex justify-content-center align-items-center flex-wrap gap-3 mt-5"
            aria-label="Paginación"
          >

            <button
              type="button"
              className="btn rounded-0 fw-bolder text-uppercase"
              disabled={!info.prev}
              onClick={() => setPage((current) => current - 1)}
              style={{
                color: '#38BDF8',
                border: '1px solid #2563EB',
                backgroundColor: '#1F2937'
              }}
            >
              ← Anterior
            </button>

            <span
              className="badge rounded-0 p-3"
              style={{
                backgroundColor: '#0B1220',
                border: '1px solid #FACC15',
                color: '#FACC15'
              }}
            >
              {page} / {info.pages}
            </span>

            <button
              type="button"
              className="btn rounded-0 fw-bolder text-uppercase"
              disabled={!info.next}
              onClick={() => setPage((current) => current + 1)}
              style={{
                backgroundColor: '#FACC15',
                color: '#111827',
                border: '1px solid #FACC15'
              }}
            >
              Siguiente →
            </button>

          </nav>

        )}

      </div>

    </main>
  );
};
