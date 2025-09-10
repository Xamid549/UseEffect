import { useEffect, useState } from 'react'
import  './main.css'

function Main() {

   const[products,setProducts] = useState(null);
   const[son,setSon] = useState(null);


 function getData(){
  
   try {
    fetch("https://dummyjson.com/products")
    .then((res) => res.json())
    .then((data) => {
      setProducts(data.products);
    });
   } catch (error) {
    console.log(error);
    
   }
  }

   useEffect(() => {
    getData();
   },[]);
   




  return (
    <div className='container '>
<div className='divv'>
        <h2><i class="fa-regular fa-chart-bar"></i>Filters</h2>
        <p>Status</p><hr />
        <p>Status</p><hr />
        <p>Status</p><hr />
        <p className='pp'>Status</p >
</div>
<div className="card-ota">
  <button className='btn2'>Filters</button>
  <button className='btn3'>Filters</button>

    <div className="cards-box">
      {products &&
       products.map((p,i) => {
        return(
         <div className="card" key={i}>
    <img src={p.images[0]} alt="dad" />
    <div className="car">
      <div className="cad">{p.category}</div>
      <div className="nima">{p.title}</div>
      <div className="pul">${p.price}</div>
      <button className="btn">Buy Now</button>
    </div>
</div>
        );
       })}
    </div>
  
  
</div>

    </div>
  )
}

export default Main
