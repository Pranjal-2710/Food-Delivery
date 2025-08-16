import React, { useEffect, useState, useRef } from 'react';

const ServiceContainer = () => {
  const [visibleSections, setVisibleSections] = useState(false);
  const sectionRef = useRef(null);

  // Function to handle click and show services
  const handleClick = () => {
    setVisibleSections(true);
  };

  const services = [
    {
      title: 'Food Delivery',
      description: 'Fast and reliable food delivery service from your favorite restaurants. Get hot and fresh meals delivered to your door in no time.',
      icon: '🍽️',
    },
    {
      title: 'Catering Services',
      description: 'Perfect for events of any size. We provide catering services that offer a wide selection of delicious cuisines, customizable for any occasion.',
      icon: '🎉',
    },
    {
      title: 'Meal Plans',
      description: 'Healthy, balanced, and convenient meal plans tailored to your dietary needs, delivered weekly to keep you on track with your nutrition goals.',
      icon: '🥗',
    },
    {
      title: 'Corporate Lunches',
      description: 'Specialized lunch packages delivered directly to your workplace, designed to provide a balanced and tasty meal for your employees.',
      icon: '🏢',
    },
    {
      title: 'Event Catering',
      description: 'From intimate gatherings to large parties, our event catering provides fresh, flavorful meals that will satisfy your guests.',
      icon: '🎊',
    },
    {
      title: 'Vegan & Gluten-Free Options',
      description: 'We offer a range of delicious vegan and gluten-free meals for those with dietary restrictions, ensuring everyone can enjoy.',
      icon: '🥦',
    },
    {
      title: 'Late Night Delivery',
      description: 'Craving a meal late at night? Our late-night delivery service ensures you can satisfy your hunger no matter the hour.',
      icon: '🌙',
    },
    {
      title: 'Customized Menus',
      description: 'We work with you to create a fully customized menu for your event or weekly meal plan to meet your specific dietary preferences.',
      icon: '📋',
    },
    {
      title: 'Express Delivery',
      description: 'In a hurry? Our express delivery ensures your food is at your doorstep in under 30 minutes, hot and ready to enjoy.',
      icon: '⚡',
    },
    {
      title: 'Kids’ Meals',
      description: 'Healthy and delicious meal options specifically curated for kids, making sure they enjoy their favorite foods with balanced nutrition.',
      icon: '👶',
    },
    {
      title: 'Party Platters',
      description: 'Hosting a party? Our platters are the perfect solution, offering a variety of tasty snacks and appetizers for all your guests.',
      icon: '🍱',
    },
    {
      title: 'Breakfast Specials',
      description: 'Start your day right with our breakfast specials, offering a range of classic and healthy options to fuel your morning.',
      icon: '🥞',
    },
    {
      title: 'Diet-Friendly Meals',
      description: 'Whether you’re on keto, paleo, or a low-carb diet, we offer meal plans that cater to your dietary needs without compromising on taste.',
      icon: '🍖',
    },
    {
      title: 'On-Demand Chefs',
      description: 'Hire a personal chef for special occasions or intimate gatherings, where they’ll prepare fresh meals right in your home.',
      icon: '👨‍🍳',
    },
    {
      title: 'Dessert Delivery',
      description: 'Satisfy your sweet tooth with our wide range of dessert options delivered straight to your door, from cakes to pastries.',
      icon: '🍰',
    },
    {
      title: 'Beverage Services',
      description: 'Quench your thirst with our variety of beverage options, including fresh juices, smoothies, and specialty drinks.',
      icon: '🥤',
    },
  ];

  return (
    <div className="bg-gray-100 py-16">
      <div className="container mx-auto px-6">
        <h2
          onClick={handleClick} // Add click handler to the header
          className="text-4xl font-bold text-gray-800 text-center mb-10 cursor-pointer"
        >
          Our Services
        </h2>
        <section
          ref={sectionRef}
          className={`mb-12 transition-opacity duration-1000 transform ${
            visibleSections ? 'opacity-100 translate-y-0' : 'opacity-100 translate-y-0'
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 shadow-lg rounded-lg text-center hover:shadow-2xl transition duration-300 transform hover:scale-105"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ServiceContainer;
