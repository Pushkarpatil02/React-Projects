import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Pokemon = () => {
  const { name } = useParams();
  const [Data, setData] = useState([]);
  useEffect(() => {
    if (!name) return;

    const fetchdata = async () => {
      let response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
      let result = await response.json();
      console.log(result);

      setData(result);
      console.log(Data);
    };
    fetchdata();
  }, [name]);
  
  console.log(Data);
  

  return (
    <div >
      <h1>Pokemon Page {name}</h1>
      {/* <h1>Pokemon Page</h1> */}
      <div className="card1">
        <h1>Name : {Data.name}</h1>
        <h2>Weight : {Data.weight}</h2>
        <h2>Experience : {Data.base_experience}</h2>
      
      </div>
    </div>
  );
};

export default Pokemon;
