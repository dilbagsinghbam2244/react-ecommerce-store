import React, { useContext } from "react";


import { CartContext } from "../contexts/CartContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const ProductCard = ({ image, title, price, id, product }) => {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate()
  return (
    
      <div key={product.id} onClick={()=>navigate(`/product/${id}`)} className="border p-4 rounded-lg shadow hover:shadow-lg transition  ">
        <img className="h-40 mx-auto object-contain" src={image} />
        <h2 className="mt-2 font-semibold line-clamp-2">{title}</h2>
        <p className="text-blue-500 font-bold mt-1">{price}</p>
        <button
          onClick={(e) => {
            e.stopPropagation()
            addToCart(product);
            toast.success("Added to cart")
          }}
          className="mt-3 w-full cursor-pointer rounded bg-blue-600 py-2 text-white"
        >
          Add to cart
        </button>
      </div>
  
  );
};

export default ProductCard;
