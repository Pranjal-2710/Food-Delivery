import React, { useState } from "react";
import Logo from '../img/logo.png';
import avatar from '../img/avatar.png';
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useStateValue } from "../context/StateProvider";
import { MdOutlineShoppingBasket, MdAdd, MdLogout } from "react-icons/md";
import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { app } from "../firebase.config";
import { actionType } from '../context/reducer';
import { GoSearch } from "react-icons/go";

const Header = () => {
    const firebaseAuth = getAuth(app);
    const provider = new GoogleAuthProvider();
    const [{ user, cartShow, cartItems }, dispatch] = useStateValue();
    const [isMenu, setIsMenu] = useState(false);

    const logout = () => {
        setIsMenu(false);
        localStorage.clear();
        dispatch({
            type: actionType.SET_USER,
            user: null
        });
    };

    const login = async () => {
        if (!user) {
            provider.setCustomParameters({ prompt: 'select_account' });
            const { user: { refreshToken, providerData } } = await signInWithPopup(firebaseAuth, provider);
            dispatch({
                type: actionType.SET_USER,
                user: providerData[0]
            });
            localStorage.setItem("user", JSON.stringify(providerData[0]));
        } else {
            setIsMenu(!isMenu);
        }
    };

    const showCart = () => {
        dispatch({
            type: actionType.SET_CART_SHOW,
            cartShow: !cartShow
        });
    };

    return (
        <header className="w-screen z-50 p-3 px-4 md:p-6 md:px-10">
            {/* Desktop and tablet */}
            <div className="hidden md:flex w-full h-full items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-1">
                    <img src={Logo} className="w-20 object-cover" alt="logo" />
                    <p className="text-headingColor text-2xl font-bold">City</p>
                </div>

                <div className="flex item-center gap-8">
                    {/* Menu links */}
                    <motion.ul initial={{ opacity: 0, x: 200 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 200 }} className="flex gap-8 items-center ">
                        <Link to="/">
                            <li className="relative group cursor-pointer transition-all duration-200 px-4 py-2">
                                <span className="text-lg text-textColor">Home</span>
                                <span className="absolute left-0 right-0 -bottom-1 h-0.5 bg-[#4973ff] scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                            </li>
                        </Link>

                        <Link to="/search">
                            <li className="relative group flex items-center gap-2 cursor-pointer transition-all duration-200 px-4 py-2">
                                <GoSearch className="text-lg text-textColor" />
                                <span className="text-lg text-textColor">Search</span>
                                <span className="absolute left-0 right-0 -bottom-1 h-0.5 bg-[#4973ff] scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                            </li>
                        </Link>

                        <Link to="/about-us">
                            <li className="relative group cursor-pointer transition-all duration-200 px-4 py-2" onClick={() => setIsMenu(false)}>
                                <span className="text-lg text-textColor">About Us</span>
                                <span className="absolute left-0 right-0 -bottom-1 h-0.5 bg-[#4973ff] scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                            </li>
                        </Link>

                        <Link to="/services">
                            <li className="relative group cursor-pointer transition-all duration-200 px-4 py-2" onClick={() => setIsMenu(false)}>
                                <span className="text-lg text-textColor">Service</span>
                                <span className="absolute left-0 right-0 -bottom-1 h-0.5 bg-[#4973ff] scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                            </li>
                        </Link>
                    </motion.ul>

                    {/* Cart Icon */}
                    <div className="relative flex items-center justify-center" onClick={showCart}>
                        <MdOutlineShoppingBasket className="text-3xl cursor-pointer" />
                        {cartItems && cartItems.length > 0 && (
                            <div className="absolute -top-3 -right-2 w-6 h-6 rounded-full bg-cartNumBg flex justify-center items-center">
                                <p className="text-white font-semibold">{cartItems.length}</p>
                            </div>
                        )}
                    </div>

                    {/* User Avatar */}
                    <div className="relative">
                        <motion.img whileTap={{ scale: 0.6 }} src={user ? user.photoURL : avatar} alt="userprofile" className="h-10 w-10 cursor-pointer rounded-full" onClick={login} />
                        {isMenu && (
                            <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} className="w-40 bg-gray-50 shadow-xl rounded-xl flex flex-col absolute top-11 right-0 px-4 py-2 border-2 border-gray-200">
                                {user && user.email === "pranjaljha2015@gmail.com" && (
                                    <Link to={'/createItem'}>
                                        <p className="px-1 py-1 flex items-center gap-3 cursor-pointer hover:bg-slate-200 transition-all duration-100 ease-in-out text-textColor text-base font-semibold" onClick={() => setIsMenu(false)}>
                                            New Item<MdAdd className="relative top-1.5 right-2" />
                                        </p>
                                    </Link>
                                )}
                                <p className="px-1 py-1 flex items-center gap-3 cursor-pointer hover:bg-slate-200 transition-all duration-100 ease-in-out text-textColor text-base font-semibold" onClick={logout}>
                                    Logout<MdLogout className="relative top-1.5 right-2" />
                                </p>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile */}
            <div className="flex md:hidden w-full h-full items-center justify-between">
                {/* Cart Icon */}
                <div className="relative flex items-center justify-center" onClick={showCart}>
                    <MdOutlineShoppingBasket className="text-3xl cursor-pointer" />
                    {cartItems && cartItems.length > 0 && (
                        <div className="absolute -top-3 -right-2 w-6 h-6 rounded-full bg-cartNumBg flex justify-center items-center">
                            <p className="text-white font-semibold">{cartItems.length}</p>
                        </div>
                    )}
                </div>

                {/* Logo */}
                <div className="flex items-center gap-1">
                    <img src={Logo} className="w-20 object-cover" alt="logo" />
                    <p className="text-headingColor text-2xl font-bold">City</p>
                </div>

                {/* User Avatar */}
                <div className="relative">
                    <motion.img whileTap={{ scale: 0.6 }} src={user ? user.photoURL : avatar} alt="userprofile" className="h-10 w-10 cursor-pointer rounded-full" onClick={login} />
                    {isMenu && (
                        <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} className="w-40 bg-gray-50 shadow-xl rounded-xl flex flex-col absolute top-11 right-0 px-4 py-2 border-2 border-gray-200">
                            {user && user.email === "pranjaljha2015@gmail.com" && (
                                <Link to={'/createItem'}>
                                    <p className="px-1 py-1 flex items-center gap-3 cursor-pointer hover:bg-slate-200 transition-all duration-100 ease-in-out text-textColor text-base font-semibold" onClick={() => setIsMenu(false)}>
                                        New Item<MdAdd className="relative top-1.5 right-2" />
                                    </p>
                                </Link>
                            )}
                            <ul className="flex flex-col">
                                <Link to="/">
                                    <li className="text-lg text-textColor cursor-pointer transition-all duration-200 hover:bg-[#4973ff] hover:text-white px-4 py-2 rounded">
                                        Home
                                    </li>
                                </Link>

                                <Link to="/search">
                                <li className="flex items-center gap-2 text-lg text-textColor cursor-pointer transition-all duration-200 hover:bg-[#4973ff] hover:text-white px-4 py-2 rounded">
                                    <GoSearch className="text-lg text-textColor" />
                                    <span>Search</span>
                                </li>
                                </Link>
                                <Link to="/about-us">
                                    <li className="text-lg text-textColor cursor-pointer transition-all duration-200 hover:bg-[#4973ff] hover:text-white px-4 py-2 rounded">
                                        About Us
                                    </li>
                                </Link>
                                <Link to="/services">
                                    <li className="text-lg text-textColor cursor-pointer transition-all duration-200 hover:bg-[#4973ff] hover:text-white px-4 py-2 rounded">
                                        Service
                                    </li>
                                </Link>
                            </ul>
                            <p className="px-1 py-1 flex items-center gap-3 cursor-pointer hover:bg-slate-200 transition-all duration-100 ease-in-out text-textColor text-base font-semibold" onClick={logout}>
                                Logout<MdLogout className="relative top-1.5 right-2" />
                            </p>
                        </motion.div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
