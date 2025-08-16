import React, { useEffect } from 'react'
import { categories } from '../utils/data'
import { useState } from "react"
import {motion} from "framer-motion"
import RowContainer from './RowContainer'
import { useStateValue } from '../context/StateProvider'
const MenuContainer = () => {
    const [{ foodItems },dispatch] = useStateValue();
    const [filter,setFilter]=useState('chicken')
    useEffect(()=>{},[filter])
  return (
    <section className="w-full my-6">
        <div className='w-full flex flex-col items-center justify-center '>
        <p className="text-2xl font-semibold capitalize text-headingColor relative before:absolute before:rounded-lg before:content before:w-32 before:h-1 before:-bottom-2 before:left-5 before:bg-gradient-to-tr from-[#662D8C] to-[#ED1E79] transition-all ease-in-out duration-100 mr-auto bottom-[70px]">
            Red Hot Dishes 
          </p>

          <div className='w-full flex items-center justify-start lg:justify-center gap-5 overflow-x-scroll scrollbar-none relative bottom-5'>
            {categories && categories.map((item)=>{
                const IconComponent=item.icon
                return(
                    <motion.div  whileTap={{scale:0.75}} onClick={()=>setFilter(item.urlParameters)} key={item.id} className={`${filter===item.urlParameters?"bg-red-600":"bg-card"} group w-24 min-w-[94px] h-28 cursor-pointer rounded-xl flex flex-col gap-3 items-center justify-center duration-100 hover:bg-red-600 `}>
                <div className={`${filter===item.urlParameters?"bg-card":"bg-red-600"} w-10 h-10 rounded-full   group-hover:bg-card flex items-center justify-center `}>
                    <IconComponent className={`${filter===item.urlParameters?"text-textColor":"text-white"} text-3xl group-hover:text-textColor`}/>
                </div>
                <p className={`text-sm ${filter===item.urlParameters?"text-white":"text-textColor"} group-hover:text-white`}>{item.Name}</p>
            </motion.div>
                )
            })}
          </div>

          <div className='w-full'>
            <RowContainer flag={false} data={foodItems?.filter((n)=>n.category===filter)}/>
          </div>
        </div>
    </section>
  )
}

export default MenuContainer