
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { Header } from './features/landing/components/Header.jsx';
import { Main } from './features/landing/components/Main.jsx';
import { Footer } from './features/landing/components/Footer.jsx';
import { Rickandmorty } from './features/landing/components/Rickandmorty.jsx';
import { Props } from './features/landing/components/Props.jsx';

// Componentes de autenticación
import { Login } from './features/auth/components/Login.jsx';
import { Register } from './features/auth/components/Register.jsx';
import { ForgotPassword } from './features/auth/components/ForgotPassword.jsx';

// Base URL configurada en Vite para GitHub Pages
const APP_BASENAME =
  import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

function App() {
  return (
    <BrowserRouter basename={APP_BASENAME}>
      <Header />

      <Routes>
        <Route path="/" element={<Main />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route path="/api" element={<Rickandmorty />} />

        <Route path="/props" element={<Props />} />

        {/* Ruta para páginas desconocidas */}
        <Route path="*" element={<Main />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
