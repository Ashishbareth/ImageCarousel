import { useEffect, useState } from "react";

//https://jsonplaceholder.typicode.com/posts
export default function FetchAPI() {
  const [data,setData] = useState([]);
    const getData = async () => {
        try {
          const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts"
          );
          const Data = await response.json();
          console.log(Data);
          setData(Data);
        
      } catch (error) {
        console.log(err);
        
      

    };
  };
  useEffect(()=>{
       getData();
  },[])
  return <>{
    data?
  data.map((currVal)=>{
    console.log(currVal)
    return<div className="container">
<h3>Title: {currVal.title}</h3>
 <p>Body: {currVal.body} </p>
 </div>
  }) : <p>Data Not Found</p>
  }</>;
}
