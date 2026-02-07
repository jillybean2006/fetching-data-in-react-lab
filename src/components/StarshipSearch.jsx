import { usestate } from "react";


function StarshipSearch({
    handleSearch,
    resultCount,
    showAllStarships,
    isFilterd,
}) {
    const [searchTerm, setSearchTerm] = usestate("");

    const [previousSearchTerm, setPreviousSearchTerm] = usestate("");

    const handelSubmit = (e) => {
        e.preventDefault();

        handelSearch(searchTerm);

        setPreviousSearchTerm(searchTerm);

        setSearchTerm("");  
    };
const handelShowAll = () => {
    showAllStarships();
    setPreviousSearchTerm("");
};

    return (
        <section>
            <p>Number of results: {resultCount}</p>
            <p>Last search: {''} {previousSearchTerm ? previousSearchTerm : 'Search for starships!'}</p>
            <form onSubmit={handelSubmit}> className="search-form"

                 <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search starships..."
        />
        <button type="submit">Search</button>
      </form>

      {isFiltered && (
        <button onClick={handleShowAll} className="reset">
          Show all starships
        </button>
      )}
    </section>
  );
}

export default StarshipSearch;

