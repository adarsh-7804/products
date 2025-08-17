import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ProductContext } from "../utils/Context";
import { nanoid } from "nanoid";
import { toast } from "react-toastify";


const Edit = () => {
  const [products, setproducts] = useContext(ProductContext);
  const navigate = useNavigate();
  const { id } = useParams();
  const [product, setproduct] = useState({
    title: "",
    description: "",
    image: "",
    price: "",
    category: "",
  });

  const ChangeHandler = (e) => {

    // console.log(e.target.name , e.value)
    setproduct({ ...product, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    setproduct(products.filter((p) => p.id == id)[0]);
  }, [id]);

  const AddProductHandler = (e) => {
    e.preventDefault();

    if (
      product.title.trim().length < 3 ||
      product.image.trim().length < 3 ||
      product.price.trim().length == 0 ||
      product.description.trim().length < 3 ||
      product.category.trim().length < 3
    ) {
      alert("Each feild should have input");
      return;
    }

    const pi = products.findIndex((p) => p.id == id)  
    const copyData = [...products];
    copyData[pi] = {...product, id } 

    console.log(product , pi)

    // const product = {
    //   ...product,
    //   id: nanoid(),
    // };
    setproducts(copyData);
    navigate("/");
    localStorage.setItem("products", JSON.stringify(copyData));
    // toast.sucess("New product added")
    navigate("/")
    navigate(-1);
    toast.success("Product edited successfully")
    console.log(product);
  };

  return (
    <div>
      <form
        onSubmit={AddProductHandler}
        className="p-[10%] w-screen h-screen flex flex-col items-center"
        action=""
      >
        <h1 className="text-2xl w-1/2 mb-2">Edit Product</h1>

        <input
          type="url"
          placeholder="Image Link "
          className="text-xl bg-zinc-200 rounded p-3 w-1/2 mb-2"
          name="image"
          onChange={ChangeHandler}
          value={product && product.image}
        >
          {products.url}
        </input>

        <input
          type="text "
          placeholder="Title"
          className="text-xl bg-zinc-200 rounded p-3 w-1/2 mb-2"
          name="title"
          onChange={ChangeHandler}
          value={product && product.title}
        >
          {products.title}
        </input>

        <div className="w-1/2 flex justify-between">
          <input
            type="text "
            placeholder="Add Category"
            className="text-xl bg-zinc-200 rounded p-3 w-[48%] mb-2"
            name="category"
            onChange={ChangeHandler}
            value={product && product.category}
          ></input>

          <input
            type="number"
            placeholder="Add Price"
            className="text-xl bg-zinc-200 rounded p-3 w-[48%] mb-2"
            name="price"
            onChange={ChangeHandler}
            value={product && product.price}
          ></input>
        </div>
        <textarea
          onChange={ChangeHandler}
          value={product && product.description}
          name="description"
          placeholder="Enter product description here"
          className="text-xl bg-zinc-200 rounded p-3 w-1/2 mb-2"
          rows="10"
        ></textarea>

        <div className="w-1/2">
          <button className="py-2  px-5 text-blue-300 border border-blue-300 rounded-md">
            Edit Product
          </button>
        </div>
      </form>
    </div>
  );
};

export default Edit;
