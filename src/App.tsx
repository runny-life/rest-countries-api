import { useCountries } from '@/hooks/useCountries.tsx';

function App() {
  const { data, status } = useCountries();

  return <>{status === 'success' && data.length}</>;
}

export default App;
