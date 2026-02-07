import { useState } from 'react';

import StarshipSearch from './components/StarshipSearch';
import StarshipList from './components/StarshipList';

function App() {
  const [starshipsData, setStarshipsData] = useState([]);
  const [displayedStarships, setDisplayedStarships] = useState([]);

  useEffect(() => {
    async function fetchStarships() {
      const ships = await starshipService.index();
      setStarshipsData(ships);
      setDisplayedStarships(ships);
    }
    fetchStarships();
  }, []);

  const handleSearch = (query) => {
    const filtered = starshipsData.filter((ship) =>
      ship.name.toLowerCase().includes(query.toLowerCase())
    );

    setDisplayedStarships(filtered);
  };

  const showAllStarships = () => {
    setDisplayedStarships(starshipsData);
  };

  const isFiltered = displayedStarships.length !== starshipsData.length;

  return (
    <main className="container">
      <h1>Star Wars API</h1>

      <StarshipSearch
        handleSearch={handleSearch}
        resultCount={displayedStarships.length}
        showAllStarships={showAllStarships}
        isFiltered={isFiltered}
      />

      <StarshipList ships={displayedStarships} />
    </main>
  );
}

export default App;
