import StarshipCard from "./StarshipCard";

function StarshipList({ starships }) {
    if (!starships || starships.length === 0) {
        return <p>Loading...</p>;
    }
    return (
        <div className="grid">
            {starships.map(starship => (
                <StarshipCard key={starship.url} starship={starship} />
            ))}
        </div>
    );
}

export default StarshipList;