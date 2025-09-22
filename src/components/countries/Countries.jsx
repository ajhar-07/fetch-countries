import React, { useState } from 'react';
import { use } from 'react';
import Country from '../Country';

const Countries = ({FetchCountries}) => {
    const CountryData=use(FetchCountries)
    // console.log(CountryData);
    const countries=CountryData.countries
     console.log(countries);
     const [TotalCountryVisited,setTotalCountryVisited]=useState([])
      const handleTotalCountryVisited=(country)=>{
          const newCountryVisited=[...TotalCountryVisited,country]
        setTotalCountryVisited(newCountryVisited)
      }
    return (
        <div>
          <h3>Total Visited:{TotalCountryVisited.length}</h3>
         
             <ul>
           {
             TotalCountryVisited.map(country=><li>{country.name.common}</li>)
           }
          </ul>
         
          {
            countries.map(country=><Country country={country}
            handleTotalCountryVisited={handleTotalCountryVisited}></Country>)
          }

        </div>
    );
};

export default Countries;