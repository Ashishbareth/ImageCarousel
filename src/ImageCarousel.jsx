import data from "./data.json"
import { useEffect, useState, useRef } from "react";
console.log(data);
const DATA_LENGTH = data.length;
export default function ImageCarousel() {
const [index, setIndex] = useState(0);
const ref = useRef(null);
console.log(ref)
const handlePrev = () =>{
    if(index == 0){
        setIndex(DATA_LENGTH-1)
    }else{
        setIndex(index-1)
    }
}
useEffect(()=>{
     ref.current = setInterval(handleNext, 1000)
    return ()=>{
clearInterval(ref.current);
    }
},[])
// console.log(index + " on render")
const handleNext = ()=>{
    // console.log(index+" inside HN")
    setIndex((prevIndex)=>{
        // console.log(prevIndex + " Updated")
        if(prevIndex==DATA_LENGTH-1){
            return 0;
        }else{
            return prevIndex+1;
        }
    })
    // if (index==DATA_LENGTH-1){
    //     setIndex(0);
    // }else{

    //     setIndex(index+1);
    // }
}
  return (
    <div onMouseEnter={()=>clearInterval(ref.current)} 
    onMouseLeave={()=>{
        ref.current = setInterval(handleNext, 1000);
    }}
    className="container"
    >

   <div onClick={handlePrev} className="left-btn">{"<"}</div>
   <img src={data[index].download_url} alt=""></img>
<div onClick={handleNext} className="right-btn">{">"}</div>
    </div>
  )
}
