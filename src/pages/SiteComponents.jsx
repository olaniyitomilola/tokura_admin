import React, { useEffect } from "react";
const url = import.meta.env.VITE_API_URL



// Dummy wig data (replace with real data or dynamic content)

const SiteComponents = () => {

  

useEffect(()=>{
  console.log(url)
},[])

  return (
    <div>
     <h1>Site Components</h1>

    </div>
  );
};

export default SiteComponents;
