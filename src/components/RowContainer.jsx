import React, { useEffect, useRef, useState } from 'react';
import { motion } from "framer-motion";
import { MdShoppingBasket } from 'react-icons/md';
import { useStateValue } from '../context/StateProvider';
import { actionType } from '../context/reducer';

const RowContainer = ({ flag, data, scrollPosition }) => {
  const rowcontainer = useRef();
  const [items,setItems]=useState([])
  const [{cartItems},dispatch]=useStateValue()
  useEffect(() => {
    if (rowcontainer.current) {
      rowcontainer.current.scrollLeft = scrollPosition;
    }
  }, [scrollPosition]);
   
  const addtocart=()=>{
    dispatch({
      type:actionType.SET_CARTITEMS,
      cartItems:items,
    })
    localStorage.setItem("cartItem", JSON.stringify(items))
  }

  useEffect(()=>{addtocart()},[items])

  return (
    <div
      ref={rowcontainer}
      className={`w-full flex gap-5 items-center bg-gradient-to-tr scroll-smooth my-3 ${flag ? "overflow-x-scroll scrollbar-none" : "overflow-x-hidden flex-wrap justify-center"}`}
    >
      {data && data.map(item => (
        <div key={item.id} className="w-275 min-w-[275px] md:w-330 md:min-w-[330px] h-[210px] my-12 backdrop-blur-lg rounded-lg p-2 bg-cardOverlay hover:drop-shadow-xl flex flex-col items-center justify-between">
          <div className="w-full flex items-center justify-between">
            <motion.img whileHover={{ scale: 1.2 }} src={item.imageURL} className="w-44 -mt-12 drop-shadow-2xl" />
            <motion.div whileTap={{ scale: 0.75 }} className="w-8 h-8 rounded-full bg-pink-700 flex items-center justify-center cursor-pointer hover:shadow-xl" onClick={()=>setItems([...cartItems,item])}>
              <MdShoppingBasket className="text-white" />
            </motion.div>
          </div>
          <div className="w-full flex-col  flex items-end justify-end">
            <p className="text-textColor font-semibold text-base md:text-lg">
              {item?.title}
            </p>
            <p className=" text-sm text-gray-500 ">{item?.calories} calories</p>
            <div className="flex items-center gap-8">
              <p className="text-lg text-headingColor font-semibold">
                <span className="text-sm ">₹</span>{item?.price}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RowContainer;