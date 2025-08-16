import React, { useEffect, useState, useRef } from 'react';
import { FaFacebook, FaInstagram, FaTwitter, FaPinterest } from 'react-icons/fa';

const AboutContainer = () => {
  const [visibleSections, setVisibleSections] = useState(Array(5).fill(false));
  const sectionsRef = useRef([]);

  useEffect(() => {
    // Set up the Intersection Observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = parseInt(entry.target.getAttribute('data-index'));
          setVisibleSections((prev) => {
            const newVisibleSections = [...prev];
            newVisibleSections[index] = true; // Mark this section as visible
            return newVisibleSections;
          });
        }
      });
    }, { threshold: 0.3 }); // Trigger when 30% of the section is visible

    // Attach the observer to each section
    sectionsRef.current.forEach((section) => {
      if (section) {
        observer.observe(section);
      }
    });

    return () => {
      // Cleanup the observer
      observer.disconnect();
    };
  }, []);

  return (
    <div className="bg-primary py-12">
      <div className="container mx-auto px-6">
        {/* Our Story Section */}
        <section
          ref={(el) => (sectionsRef.current[0] = el)}
          data-index={0}
          className={`mb-12 transition-opacity duration-700 transform ${visibleSections[0] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <h2 className="text-4xl font-bold text-gray-800 text-center mb-6">Our Story</h2>
          <p className="text-lg text-gray-600 text-center leading-7 max-w-2xl mx-auto">
            At <strong>FoodDelight</strong>, we believe that great food should be delivered hot and fast, right to your doorstep.
            Our journey started with a mission to connect food lovers with their favorite meals, hassle-free. Whether you’re craving comfort food,
            healthy options, or an indulgent dessert, we’ve got you covered!
          </p>
        </section>

        {/* What We Offer Section */}
        <section
          ref={(el) => (sectionsRef.current[1] = el)}
          data-index={1}
          className={`mb-12 transition-opacity duration-700 transform ${visibleSections[1] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <h2 className="text-4xl font-bold text-gray-800 text-center mb-6">What We Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Wide Variety of Cuisines',
                description: 'From fast food to gourmet meals, we partner with top restaurants to provide a diverse range of cuisines to satisfy all your cravings.',
              },
              {
                title: 'Fast Delivery',
                description: 'We understand that when hunger strikes, time matters. Our delivery system ensures that your food arrives at your doorstep quickly and hot!',
              },
              {
                title: 'Fresh and Quality Ingredients',
                description: 'We partner with restaurants that prioritize fresh and high-quality ingredients, so you can enjoy nutritious, delicious meals every time.',
              },
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 shadow-lg rounded-lg text-center transition transform hover:scale-105 hover:shadow-2xl">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section
          ref={(el) => (sectionsRef.current[2] = el)}
          data-index={2}
          className={`mb-12 transition-opacity duration-700 transform ${visibleSections[2] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <h2 className="text-4xl font-bold text-gray-800 text-center mb-6">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {[
              "Speed – Your food, delivered on time, every time.",
              "Quality – Only the best ingredients and restaurants.",
              "Convenience – Order from your phone, anytime, anywhere.",
              "Affordable Prices – Great value for money without compromising on quality.",
              "Customer Support – Responsive customer service to assist with any queries or issues.",
              "Environmental Responsibility – Commitment to eco-friendly practices, including sustainable packaging and reducing carbon footprints.",
              "User-Friendly App – An intuitive app interface that makes ordering seamless and enjoyable.",
              "Secure Payment Options – Multiple safe and secure payment methods for a hassle-free checkout experience.",
              "Loyalty Rewards – A rewards program that offers discounts and benefits for frequent users.",
              "Real-Time Tracking – Track your order live from the restaurant to your doorstep.",
              "Special Offers – Regular discounts and promotions to keep your cravings satisfied at lower prices."
            ].map((item, index) => (
              <div key={index} className="text-lg text-gray-600 transition duration-500 hover:text-gray-800">
                <strong>{item.split(' – ')[0]}</strong> – {item.split(' – ')[1]}
              </div>
            ))}
          </div>
        </section>

        {/* Our Mission Section */}
        <section
          ref={(el) => (sectionsRef.current[3] = el)}
          data-index={3}
          className={`mb-12 transition-opacity duration-700 transform ${visibleSections[3] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <h2 className="text-4xl font-bold text-gray-800 text-center mb-6">Our Mission</h2>
          <p className="text-lg text-gray-600 text-center leading-7 max-w-2xl mx-auto">
            Our mission is simple – to bring you delicious, hot meals right when you need them. With every delivery, we aim to exceed expectations
            and redefine food delivery, one satisfied customer at a time.
          </p>
        </section>

        {/* Contact Us Section */}
        <section
          ref={(el) => (sectionsRef.current[4] = el)}
          data-index={4}
          className={`mb-12 transition-opacity duration-700 transform ${visibleSections[4] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <h2 className="text-4xl font-bold text-gray-800 text-center mb-6">Contact Us</h2>
          <p className="text-lg text-gray-600 text-center leading-7 max-w-2xl mx-auto mb-6">
            We’d love to hear from you! Reach out to us through social media:
          </p>
          <div className="flex justify-center space-x-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebook className="text-gray-600 hover:text-blue-600 text-2xl transition duration-300" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram className="text-gray-600 hover:text-pink-600 text-2xl transition duration-300" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <FaTwitter className="text-gray-600 hover:text-blue-400 text-2xl transition duration-300" />
            </a>
            <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer">
              <FaPinterest className="text-gray-600 hover:text-red-600 text-2xl transition duration-300" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}

export default AboutContainer;
