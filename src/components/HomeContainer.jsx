import React from 'react'
import Deliveryy from '../img/deliveryy.png'
import Bg from '../img/Bg.png'
import { data } from '../utils/data'

const HomeContainer = () => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-2 w-full" id="home">
            <div className="py-2 flex-1 flex flex-col items-start justify-center gap-6">
                <div className="flex items-center gap-2 justify-center bg-orange-100 px-4 py-1 rounded-full mb-3">
                    <p className="text-base text-orange-500 font-semibold">Bike Delivery</p>
                    <div className="w-14 h-14 bg-white rounded-full relative left-1 drop-shadow-xl">
                        <img src={Deliveryy} className="h-full w-full object-contain" alt=""delivery/>
                    </div>
                </div>
                <p className="text-[2.5rem] lg:text-[4.5rem] font-bold tracking-wide text-headingColor">Satisfy Your Cravings, <span className="text-orange-600 text-[3rem] lg:text-[5rem]">Delivered Hot and Fast</span></p>

                <p className="text-base text-headingColor text-center md:text-left md:w-[80%] font-semibold ">Craving something delicious? We've got you covered! Our service brings your favorite meals from local restaurants straight to your doorstep, hot and fresh. With a wide variety of cuisines and lightning-fast delivery, we make satisfying your hunger as easy as a few clicks. Whether you're in the mood for comfort food or something new, our menu has it all. Enjoy fast, reliable service and food that’s always cooked to perfection.</p>

                <button type="button" className="bg-gradient-to-br from-orange-400 to bg-orange-500 w-full md:w-auto px-4 py-2 rounded-lg hover:shadow-lg transition-all ease-in-out duration-100">Order Now</button>
            </div>
            <div className="py-2 flex-1 flex items-center relative">
                <img src={Bg} className='h-420 w-full lg:w-auto lg:h-650 ml-auto' alt="Bg"/>
                <div className='w-full h-full absolute left-0 top-0 flex flex-wrap items-center justify-center gap-6 px-4 py-4'>
                    {data && data.map((i) => (
                        <div key={i.id} className='min-w-[30px] max-w-[120px] lg:min-w-[190px] lg:max-w-[190px]
                        md:min-w-[130px] md:max-w-[130px] p-4 bg-cardOverlay backdrop-blur-md rounded-3xl hover:scale-105 transition-all duration-200 cursor-pointer flex flex-col items-center justify-center space-y-4 drop-shadow-xl'>
                            <img src={i.imageSrc} className='w-20 lg:w-40 -mt-10 lg:-mt-28  h-auto object-contain' alt={i.Name} />
                            <p className='text-base lg:text-lg font-semibold text-textColor text-center mt-2 lg:mt-4 '>{i.Name}</p>
                            <p className='lg:text-sm text-[10px] text-lighttextGray font-semibold text-center lg:my-3 my-1'>{i.desc}</p>
                            <p className='text-sm font-semibold text-headingColor text-center'>
                                <span className='text-xs'>&#8377;</span>{i.price}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
  )
}

export default HomeContainer