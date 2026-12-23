import Header from '@/components/Header/Header.tsx';
import { Route, Routes } from 'react-router';
import HomePage from '@/pages/HomePage/HomePage.tsx';

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
