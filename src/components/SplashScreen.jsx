import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import '../App.css'; // Import the external style.css for additional effects if needed

const SplashScreen = ({ setShowSplash }) => {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowButton(true);
    }, 1500);

    return () => clearTimeout(timer); // Cleanup timer on unmount
  }, []);

  const handleEnterClick = () => {
    setShowSplash(false); // Hide splash screen on button click
  };

  return (
    <div className="relative w-screen h-screen">
      {/* Background Video */}
      <video
        className="w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source
          src="https://videos.pexels.com/video-files/3195650/3195650-uhd_2560_1440_25fps.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>

      {/* Shiny Glass Hover Button */}
      {showButton && (
        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
          <motion.a
            
            onClick={handleEnterClick}
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.8,
              type: "spring",
              stiffness: 120,
              damping: 12,
            }}
            className="shiny-glass-button relative overflow-hidden px-10 py-4 text-white text-lg font-bold rounded-lg backdrop-blur-md bg-opacity-30"
          >
            <span className="relative z-10 cursor-pointer">Enter the Website</span>
            <div className="shine"></div>
          </motion.a>
        </div>
      )}
    </div>
  );
};

export default SplashScreen;
