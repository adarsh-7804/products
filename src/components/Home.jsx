import React, { useEffect ,useState } from "react";
import { Link, useLocation } from "react-router-dom"
import Nav from "./Nav"
import { useContext } from "react"
import { ProductContext } from './../utils/Context';
import Loading from "./Loading";
import axios from "axios";

const Home = () => {

  const [ products ] = useContext(ProductContext);
  const { search } = useLocation();
  const category = decodeURIComponent(search.split("=")[1])

  const [filterProducts , setfilterProducts] = useState(null);

  const getproductcategory = async () => {
    try {
      const {data} = await axios.get(`/products/category/${category}`)
      setfilterProducts(data);  
    }catch (error) {
      console.log(error);
    }
  };

  // useEffect(() => {
  //   if(!filterProducts) setfilterProducts(products)
  //   if (category.length != "undefined") getproductcategory();

  // }, [category , products]
  //         )


  useEffect(() => {
  if (!filterProducts || category === "undefined") 
    // no category selected -> show everything
    setfilterProducts(products);
  if(category != "undefined"){

    setfilterProducts(products.filter(p => p.category == category))

  }
  //  else {
  //   // category selected -> fetch filtered list
  //   getproductcategory();
  // }
}, [category, products]);
          

  console.log(products);

  return  products ? (
    <>

    <Nav />

    <div className=' w-[85%]   pt-[2%] flex flex-wrap overflow-x-hidden overflow-y-auto '>

      {filterProducts && filterProducts.map((p,i) => (
        <Link  key={p.id} to={`/details/${p.id}`} className='card ml-10 mt-4 p-5 border-white shadow-2xl	 rounded-m w-[15%] h-[40vh] flex items-center  flex-col'>

          <div className=' transform transition-transform duration-300 hover:scale-105 mb-3 w-full h-[90%] bg-contain bg-no-repeat bg-center'
            style={{backgroundImage: `url(${p.image})  `
            }} 
            
          ></div>

          <h1 className='text-[10px] flex justify-center font-bold '>{p.title}</h1>

      </Link>
    
    ))}

       
        

    </div>
      </>
     
  ) : (
     <Loading />
  )
}

export default Home;

















// 


