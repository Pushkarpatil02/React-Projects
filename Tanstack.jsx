import { useQuery  } from '@tanstack/react-query'
import React from 'react'

const Tanstack = () => {
    const {data ,isPending ,error} =useQuery({
        queryKey : [],
        queryFn :async ()=>await fetch("https://pokeapi.co/api/v2/pokemon").then(e=>e.json())
    })
    if ( isPending) return <h1>Loading ...</h1>
    if (error) return <h1>Error....</h1>
    console.log(data);
    
  return (
    <div>
        {data.results.map((ele)=>{
            return <div>
                <h1>{ele.name}</h1>
                <a href={ele.url}>URL</a>
            </div>
        })}
    </div>
  )
}

export default Tanstack