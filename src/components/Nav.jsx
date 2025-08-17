import React, { useContext } from 'react'
import { ProductContext } from '../utils/Context'
import { Link } from 'react-router-dom';

const Nav = () => {

  const[products] = useContext(ProductContext)

  let  distinct_category = products && products.reduce((acc , cv) =>[...acc,cv.category], []);
  distinct_category = [ ...new Set(distinct_category)];
  console.log(distinct_category )

  const color = () => {
    return `rgba(${(Math.random() *255).toFixed()} ,${(
      Math.random() *255 
    ).toFixed()},${(Math.random() *255).toFixed()},0.3)`;
  };

  return (
    <nav className='w-[15%]  flex flex-col  items-center pt-5 bg-zinc-100'>
        <a className='py-2  px-5 border border-blue-300 rounded-md' href="/create">Add New Product</a>

        <hr className=' w-[80%] my-3 border-zinc-400 ' ></hr>

        <h1 className='text-2xl mb-3 w-[80%] '>Categorey Filter </h1>
        <div className='w-[80%] '>

          {distinct_category.map((c,i) => (

            <Link 
              key={i}
              to = {`/?category=${c}`}
              className='transform transition-transform duration-300 hover:scale-105 mb-3 flex items-center gap-2 '>

                <span style={ {backgroundColor : color()} } className='rounded-full inline-block mr-2 w-[15px] h-[15px] '></span>{" "}
                {c}

            </ Link>

          ))}

          
          
        </div>
      </nav>
  )
}

export default Nav










{/* < li className='mb-3 flex items-center gap-2 '>
          <span className='rounded-full inline-block mr-2 w-[15px] h-[15px] bg-red-200'></span>Cat 2
          </ li>
          < li className='mb-3 flex items-center gap-2 '>
          <span className='rounded-full inline-block mr-2 w-[15px] h-[15px] bg-yellow-200'></span>Cat 3
          </ li> */}