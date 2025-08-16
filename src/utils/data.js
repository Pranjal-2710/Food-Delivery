import IceCream from '../img/icecream.png'
import Fish from '../img/fish.png'
import Chicken from '../img/chick.png'
import Gulab from '../img/ggg.png'
import { GiChickenOven,GiHamburger,GiCupcake,GiGrapes,GiDoubleFish} from "react-icons/gi"
import { FaBowlRice,FaIceCream,FaPizzaSlice } from "react-icons/fa6"
import { TbBeerFilled,TbSoupFilled } from "react-icons/tb"

export const data=[
    {id:1,Name:'Icecream',desc:"Chocolate & Vanilla",price:"100",imageSrc:IceCream},
    {id:2,Name:"Grilled Fish",desc:"Marinated, Juicy & lemony",price:"260",imageSrc:Fish},
    {id:3,Name:"Grilled Chicken",desc:"Smoky, Tender & flavorful",price:"220",imageSrc:Chicken},
    {id:4,Name:"Gulab Jamun",desc:"Soft, Sweet & Spongy Delight",price:"60",imageSrc:Gulab}
]

export const categories=[
    {
        id:1,
        Name:"Chicken",
        icon:GiChickenOven,
        urlParameters:"chicken",
    },

    {
        id:2,
        Name:"Curry",
        icon:TbSoupFilled,
        urlParameters:"curry",
    },
    {
        id:3,
        Name:"Rice",
        icon:FaBowlRice,
        urlParameters:"rice",
    },
    {
        id:4,
        Name:"Fish",
        icon: GiDoubleFish,
        urlParameters:"fish",
    },
    {
        id:5,
        Name:"Burger",
        icon:GiHamburger,
        urlParameters:"burger",
    },
    {
        id:6,
        Name:"Fruits",
        icon:GiGrapes,
        urlParameters:"fruits",
    },
    {
        id:7,
        Name:"Icecreams",
        icon:FaIceCream,
        urlParameters:'icecreams',
    },
    {
        id:8,
        Name:"Soft Drinks",
        icon:TbBeerFilled,
        urlParameters:"soft drinks",
    },
    {
        id:9,
        Name:"Desserts",
        icon:GiCupcake,
        urlParameters:"desserts",

    },
    {
        id:10,
        Name:"Pizza",
        icon:FaPizzaSlice,
        urlParameters:"pizza",
    }
]
