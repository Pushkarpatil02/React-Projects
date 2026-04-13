import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";
import Tanstack from "./Tanstack";
import { QueryClientProvider } from "@tanstack/react-query";

const Api = () => {
  let [Data, setData] = useState([]);
  // let [limit] = useState(20);
 
  let [page, setPage] = useState(1);

   let limit = 20;
   let offset = (page - 1) * limit;

  const ref = useRef(null);

  useEffect(() => {
    let fetchdata = async () => {
      let response = await fetch(`https://pokeapi.co/api/v2/pokemon/?limit =${limit}&offset=${offset}`);
      let result = await response.json();
      console.log(result);

      setData(result.results);
      // console.log(Data);
    };
    fetchdata();
  }, [page ]);

  console.log(Data);

  let handlenext = ()=>{
    setPage(page  + 1)
  }
  let handleprev = ()=>{
    setPage(page - 1)
  }

  return (
    <div>
      <h1 ref={ref}>Pokemon Characters</h1>
      <h1>Page no. : {page}</h1>
      <button onClick={handleprev} disabled={page==1}>Prev.</button> 
      <button onClick={handlenext}>Next</button><br /><br />

      <div className="parent">
        {Data.map((ele, index) => {
          return (
            <div key={index} className="card">
              <h2>Name : {ele.name}</h2>
              <Link to={`/pokemon/${ele.name}`}>Url</Link> 
            </div>
          );
        })}
      </div>

    
     
    </div>
  );
};

export default Api;
