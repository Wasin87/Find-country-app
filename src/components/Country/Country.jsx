import React, { useState } from 'react';

const Country = ({country,handleVisitedCountries, handleVisitedFlags}) => {
    const [visited , setVisited] = useState(false);
     console.log(handleVisitedCountries);
    const handleVisited = () => {
        setVisited(!visited);
        handleVisitedCountries(country)
    }
     
    return (
        <div className= {`Country ${visited && 'Country-visited'}`}>
            <img src={country.flags.flags.png} className='image' alt={country.flags.flags.alt} />
            <h3>Name: {country.name.common}</h3>
            <h4>Capital: {country.capital.capital}</h4>
            <p>Area: {country.area.area} {country.area.area > 300000 ? "Big Country" : "Small country"}</p>
            <p>Population: {country.population.population}</p>
            <div className='btn'>
             <button onClick={handleVisited}> {visited ? 'Visited' : 'Not Visited'} </button>
            <button onClick={() => {handleVisitedFlags(country.flags.flags.png)}}>Add Visited Flag</button>
            </div>
            
        </div>
    );
};

export default Country;