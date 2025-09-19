import React, { useState } from 'react';

const Country = ({country}) => {
    const [visited , setVisited] = useState(false);

    const handleVisited = () => {
        setVisited(!visited)
    }
     
    return (
        <div className= {`Country ${visited && 'Country-visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>Name: {country.name.common}</h3>
            <h4>Capital: {country.capital.capital}</h4>
            <p>Area: {country.area.area} {country.area.area > 300000 ? "Big Country" : "Small country"}</p>
            <p>Population: {country.population.population}</p>
            <button onClick={handleVisited}> {visited ? 'Visited' : 'Not Visited'} </button>
        </div>
    );
};

export default Country;