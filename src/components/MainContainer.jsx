import React, { useEffect, useState } from "react";
import HomeContainer from "./HomeContainer";
import { motion } from "framer-motion";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import RowContainer from "./RowContainer";
import { useStateValue } from "../context/StateProvider";
import MenuContainer from "./MenuContainer";
import CartContainer from './CartContainer';

const MainContainer = () => {
  const [{ foodItems,cartShow }] = useStateValue();
  const [scrollPosition, setScrollPosition] = useState(0);
  const scrollAmount = 300;

  const handleScroll = (direction) => {
    setScrollPosition((prev) => prev + direction * scrollAmount);
  };
  useEffect(()=>{},[cartShow])

  return (
    <div className="flex w-full h-auto flex-col items-center justify-center">
      <HomeContainer />

      <section className="w-full my-6">
        <div className="w-full flex items-center justify-between">
          <p className="text-2xl font-semibold capitalize text-headingColor relative before:absolute before:rounded-lg before:content before:w-36 before:h-1 before:-bottom-2 before:left-0 before:bg-gradient-to-tr from-[#662D8C] to-[#ED1E79] transition-all ease-in-out duration-100">
            Our Fresh & Healthy Fruits
          </p>

          <div className="hidden md:flex gap-3 items-center">
            <motion.div
              whileTap={{ scale: 1.5 }}
              className="w-8 h-8 rounded-lg bg-red-400 hover:bg-gradient-to-tr hover:from-[#FF512F] hover:to-[#DD2476] cursor-pointer transition-all duration-100 ease-in-out hover:shadow-lg flex items-center justify-center"
              onClick={() => handleScroll(-1)}
            >
              <MdChevronLeft className="text-white text-xl" />
            </motion.div>
            <motion.div
              whileTap={{ scale: 1.5 }}
              className="w-8 h-8 rounded-lg bg-gradient-to-tr  bg-red-400 hover:bg-gradient-to-tr hover:from-[#FF512F] hover:to-[#DD2476] cursor-pointer transition-all duration-100 ease-in-out hover:shadow-lg flex items-center justify-center"
              onClick={() => handleScroll(1)}
            >
              <MdChevronRight className="text-white text-xl" />
            </motion.div>
          </div>
        </div>
        <RowContainer scrollPosition={scrollPosition} flag={true} data={foodItems?.filter((n) => n.category === "fruits")} />
      </section>

      <MenuContainer/>

      {cartShow && (
        <CartContainer/>
      )}
    </div>
  );
};

export default MainContainer;