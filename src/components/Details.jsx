import { useEffect, useState } from "react";
import React from "react";
import { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import Loading from "./Loading";
import { ProductContext } from "../utils/Context";




const Details = () => {
  const [products, setproducts] = useContext(ProductContext);
  const [product, setproduct] = useState(null);
  const { id } = useParams();

  // console.log(id)

  // const getsingleproduct = async () => {
  //     try{
  //         const {data} = await axios.get(`/product/${id}`)
  //         (data)
  //     }catch(error){
  //         console.log(error)
  //     }

  // }

//   useEffect(() =>  {
//       if(!product && product){
//           setproduct(product.filter((p) => p.id == id) )
//           setproduct(foundProduct);
//       }
//       // getsingleproduct();
//   } , [products , product,id])




  useEffect(() => {
    if (products && products.length > 0 && !product) {
      const foundProduct = products.find((p) => p.id == id);
      setproduct(foundProduct);
    }
  }, [products, product, id]);




  const ProductDeleteHandler = () => {
    const filteredProducts = products.filter((p) => p.id !== id);
    setproducts(filteredProducts);
    localStorage.setItem("products", JSON.stringify(filteredProducts));
   
  };

  return product ? (
    <div className="w-[70%] h-full flex justify-between  m-auto p-[10%]">
      <img className="object-contain      mr-3" src={`${product.image}`} />

      <div className="content w-[40%] ">
        <h1 className="mt-3 text-3xl">{product.title}</h1>

        <h4 className="mt-1 text-zinc-500">{product.category}</h4>

        <h2 className="mt-3">${product.price}</h2>

        <p className="mt-3 mb-[8%] text-[14px] ">{product.description}</p>

        <Link to={`/edit/${product.id}`} className=" py-2  px-5 border border-blue-300 text-blue-300 rounded-md">
          Edit
        </Link>

        <button
          onClick={() => ProductDeleteHandler(product.id)}
          className=" ml-5 mt-2 py-2  px-5 border border-red-300 text-red-300 rounded-md"
        >
          Delete
        </button>
        
        {/* <button   
          type="button"
          onClick={() => ProductDeleteHandler(product.id)}
          className=" ml-5 mt-2 py-2  px-5 border border-red-300 text-red-300 rounded-md">Delete</button> */}

      </div>
    </div>
  ) : (
    <Loading />
  );
};

export default Details;
