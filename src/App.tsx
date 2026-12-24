import Header from '@/components/Header/Header.tsx';
import { Route, Routes } from 'react-router';
import HomePage from '@/pages/HomePage/HomePage.tsx';
import CardPage from '@/pages/CardPage/CardPage.tsx';

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/country/:id" element={<CardPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
