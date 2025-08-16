import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Header, MainContainer, CreateContainer } from './components';
import { AnimatePresence } from 'framer-motion';
import { useStateValue } from './context/StateProvider';
import { getAllFoodItems } from './utils/firebaseFunctions';
import { actionType } from './context/reducer';
import SplashScreen from './components/SplashScreen';  // Import SplashScreen component
import SearchContainer from './components/SearchContainer'
import AboutContainer from './components/AboutContainer'
import ServiceContainer from './components/ServiceContainer';
function App() {
  const [{ foodItems }, dispatch] = useStateValue();
  const [showSplash, setShowSplash] = useState(true); // State to control splash screen

  const fetchData = async () => {
    await getAllFoodItems().then(data => {
      dispatch({
        type: actionType.SET_FOOD_ITEMS,
        foodItems: data,
      });
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (showSplash) {
    // Only show the splash screen until the button is clicked
    return <SplashScreen setShowSplash={setShowSplash} />;
  }

  return (
    <AnimatePresence>
      <div className="bg-primary w-screen h-auto flex flex-col">
        <Header />
        <main className="w-full -mt-1 md:-mt-5 px-4 md:px-12 py-4">
          <Routes>
            <Route path="/*" element={<MainContainer />} />
            <Route path="/createItem" element={<CreateContainer />} />
            <Route path="/search" element={<SearchContainer />} />
            <Route path="/about-us" element={<AboutContainer />} />
            <Route path="/services" element={<ServiceContainer/>} />

          </Routes>
        </main>
      </div>
    </AnimatePresence>
  );
}

export default App;
