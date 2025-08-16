import React, { useState } from 'react';
import RowContainer from './RowContainer';
import { useStateValue } from '../context/StateProvider';

const SearchContainer = () => {
  const [{ foodItems }] = useStateValue();
  const [searchTerm, setSearchTerm] = useState('');
  const [submitted, setSubmitted] = useState(false); // State to track if the search has been submitted

  // Filter food items based on the search term
  const filteredItems = foodItems?.filter((item) => {
    // Check if the title matches the search term
    const titleMatch = item.title.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Check if the category matches the search term
    const categoryMatch = item.category?.toLowerCase().includes(searchTerm.toLowerCase());

    return titleMatch || categoryMatch; // Return items that match either the title or category
  });

  // Handle the key press event for "Enter"
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      setSubmitted(true);
    }
  };

  return (
    <section className="w-full my-6">
      <div className="w-full flex flex-col items-center justify-center mt-20">
        <p className="text-2xl font-semibold capitalize text-headingColor relative before:absolute before:rounded-lg before:content before:w-32 before:h-1 before:-bottom-2 before:left-5 before:bg-gradient-to-tr from-[#662D8C] to-[#ED1E79] transition-all ease-in-out duration-100 mr-auto bottom-[70px]">
          Search Your Favorite Dishes
        </p>

        {/* Search Input */}
        <div className="w-full flex items-center justify-center my-4">
          <input
            type="text"
            placeholder="Search for dishes..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setSubmitted(false); // Reset submitted state when typing
            }}
            onKeyPress={handleKeyPress} // Handle key press event
            className="w-3/4 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>

        {/* Display Filtered Results Only If Search Has Been Submitted */}
        <div className="w-full">
          {submitted && searchTerm ? (
            filteredItems && filteredItems.length > 0 ? (
              <RowContainer flag={false} data={filteredItems} />
            ) : (
              <p className="text-center text-gray-500">No items found.</p>
            )
          ) : null} {/* Don't display anything if search has not been submitted */}
        </div>
      </div>
    </section>
  );
};

export default SearchContainer;
