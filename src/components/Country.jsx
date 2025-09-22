import React, { useState } from 'react';
import './country.css'
const Country = ({country,handleTotalCountryVisited}) => {

    const [Visited,setVisited]=useState(false)

    const handleVisited=()=>{
        setVisited(Visited?false:true)
        handleTotalCountryVisited(country)
    }
    return (
        <div className='country'>
            <img src={country.flags.flags.png} alt="" srcset="" />
         <h3>common Name :{country.name.common}</h3> 
         <h2>Region : {country.region.region}</h2>
         <p>Capital : {country.capital.capital}</p>
        
         <p>area :{country.area.area}</p>
         
         {
            country.area.area<3000000?<p>Small Country</p>:<p>Big Country</p>
         }
<button 
         className={`${Visited?"btn-visited":"btn-not-visited"}`}
         onClick={handleVisited}>{
            Visited?"Visited":"Not Visited"}</button>
        </div>
    );
};

export default Country;