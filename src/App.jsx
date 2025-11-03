import React, { useState, useCallback } from "react";
import { motion } from "framer-motion";
import Particles from "react-tsparticles";
import { loadLinksPreset } from "tsparticles-preset-links";
import { FaCode, FaShoppingCart, FaSearch, FaCog, FaPhone, FaEnvelope, FaClock, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

export default function App() {
  const [currency, setCurrency] = useState("ETB");

  const handleCurrencyToggle = () => {
    setCurrency(currency === "ETB" ? "USD" : "ETB");
  };

  const handleGetStarted = () => {
    // Scroll to contact or show alert for demo
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    // alert('Get Started clicked! Redirecting to consultation.');
  };

  const handleLearnMore = () => {
    // Scroll to services
    document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
    // alert('Learn More clicked! Exploring services.');
  };

  const handleChoosePlan = () => {
    // Scroll to contact or show alert
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    // alert('Choose Plan clicked! Let\'s discuss your needs.');
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    // Basic form submission simulation
    alert('Message sent! We\'ll get back to you soon.');
    e.target.reset();
  };

  const prices = {
    USD: ["$400", "$700", "$2,000"],
    ETB: ["15,000 Birr", "60,000 Birr", "110,000 Birr +"],
  };

  const standardFeatures = [
    "4–7 pages (includes Services, Portfolio, etc.)",
    "Fully custom design",
    "Advanced SEO setup",
    "Fast hosting setup and maintenance",
    "Basic AI chat or analytics integration"
  ];

  const advancedFeatures = [
    "8–12+ pages",
    "Custom animations, dashboards, or integrations",
    "CMS (WordPress, Headless, or Laravel backend)",
    "Multi-language support",
    "Priority support + training"
  ];

  const enterpriseFeatures = [
    "Full-stack web app (custom features, database, admin panel)",
    "Scalable architecture (React + Node / Laravel)",
    "Custom API integrations",
    "Long-term maintenance & support contracts"
  ];

  return (
    <div className="bg-black text-white min-h-screen font-sans scroll-smooth relative overflow-x-hidden">
      {/* Enhanced Particle Background - More Visible Network */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Particles
          id="tsparticles"
          init={useCallback(async (engine) => {
            await loadLinksPreset(engine);
          }, [])}
          options={{
            preset: "links",
            background: { 
              color: { value: "#000" },
              opacity: 1 
            },
            particles: {
              color: { value: "#00bfff" },
              links: { 
                enable: true, 
                color: "#00bfff", 
                opacity: 0.5,
                width: 1.5,
                distance: 120
              },
              move: { 
                enable: true, 
                speed: { min: 0.5, max: 1.5 } 
              },
              number: { 
                value: 100,
                density: { enable: true, value_area: 800 }
              },
              opacity: { value: 0.7, random: true },
              shape: { type: "circle" },
              size: { value: { min: 2, max: 6 }, random: true },
              interactivity: {
                events: {
                  onHover: { enable: true, mode: "grab" },
                  onClick: { enable: true, mode: "push" }
                }
              }
            },
            detectRetina: true,
            fullScreen: { enable: true, zIndex: -1 }
          }}
        />
      </div>

      {/* All Content - Elevated above particles */}
      <div className="relative z-10">
        {/* Navbar */}
        <nav className="fixed w-full top-0 left-0 z-20 bg-black/70 backdrop-blur-md shadow-lg">
          <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
            <h1 className="text-2xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              AB Web Solutions
            </h1>
            <div className="space-x-6 hidden md:block">
              <a href="#home" className="hover:text-cyan-400 transition-colors">Home</a>
              <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
              <a href="#services" className="hover:text-cyan-400 transition-colors">Services</a>
              <a href="#pricing" className="hover:text-cyan-400 transition-colors">Pricing</a>
              <a href="#portfolio" className="hover:text-cyan-400 transition-colors">Portfolio</a>
              <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
            </div>
            <button onClick={handleGetStarted} className="ml-6 bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2 rounded-lg font-semibold hover:from-cyan-300 transition-all">
              Get Started
            </button>
          </div>
        </nav>

        {/* Spacer for fixed nav */}
        <div className="pt-20"></div>

        {/* Home Section */}
        <section
          id="home"
          className="min-h-screen flex flex-col justify-center items-center text-center px-4"
        >
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-6"
          >
            Empowering Businesses Online
          </motion.h1>
          <p className="text-gray-300 max-w-xl mx-auto text-xl">
            We build modern, scalable, and high-performance websites that help your
            business grow in the digital world.
          </p>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            onClick={handleLearnMore}
            className="mt-8 bg-gradient-to-r from-cyan-400 to-blue-500 px-8 py-4 rounded-lg font-semibold text-lg hover:from-cyan-300 transition-all"
          >
            Learn More
          </motion.button>
        </section>

        {/* Updated About Section - Text Left, Tech Image Right */}
        <section id="about" className="py-32 px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6 text-left"
            >
              <h2 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-6">
                We Don't Just Build Websites, We Craft Digital Experiences
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                At AB Web Solutions, we believe every brand deserves to reach its peak online. Our mission is simple yet powerful: transform struggling digital presences into commanding online authorities that drive real business growth.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                We combine cutting-edge design with conversion psychology, lightning-fast performance with SEO mastery, and stunning visuals with bulletproof functionality. The result? Websites that don't just look incredible—they perform incredibly.
              </p>
              {/* Key Pillars */}
              <div className="space-y-4 mt-8">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-cyan-400">Conversion-Focused Design</h4>
                    <p className="text-gray-400">Every element strategically placed to turn visitors into customers</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-cyan-400">Lightning Performance</h4>
                    <p className="text-gray-400">Optimized for speed, SEO, and user experience across all devices</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-cyan-400">Ongoing Partnership</h4>
                    <p className="text-gray-400">24/7 support and maintenance to keep your site at peak performance</p>
                  </div>
                </div>
              </div>
            </motion.div>
            {/* Right: Techy Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img 
                src="/tech-about.jpg" 
                alt="Tech Innovation at AB Web Solutions"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl border border-cyan-500/20"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl"></div>
            </motion.div>
          </div>
        </section>

        {/* Updated Services Section - 4-Card Grid Like Your Image + Scroll Animation */}
        <section id="services" className="py-32 px-6 bg-black/50">
          <motion.div
            className="max-w-6xl mx-auto text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4">
              Comprehensive Solutions for Digital Success
            </h2>
            <p className="text-gray-300 max-w-3xl mx-auto text-lg mb-16">
              From concept to launch and beyond, we provide everything you need to establish a powerful online presence that drives real business results.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {/* Card 1: Web Design & Development */}
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="p-6 bg-gray-900/50 rounded-2xl border border-cyan-500/20 shadow-lg relative overflow-hidden"
            >
              <FaCode className="text-4xl text-cyan-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3 text-white">Web Design & Development</h3>
              <p className="text-gray-400 mb-4 text-sm">Custom, responsive websites built with modern technologies. Mobile-first design that converts visitors into customers.</p>
              <ul className="space-y-2 text-left">
                <li className="flex items-center text-cyan-400"><span className="w-2 h-2 bg-cyan-400 rounded-full mr-2"></span>Responsive Design</li>
                <li className="flex items-center text-cyan-400"><span className="w-2 h-2 bg-cyan-400 rounded-full mr-2"></span>Modern UI/UX</li>
                <li className="flex items-center text-cyan-400"><span className="w-2 h-2 bg-cyan-400 rounded-full mr-2"></span>Fast Loading</li>
                <li className="flex items-center text-cyan-400"><span className="w-2 h-2 bg-cyan-400 rounded-full mr-2"></span>SEO Ready</li>
              </ul>
            </motion.div>

            {/* Card 2: E-commerce Solutions */}
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="p-6 bg-gray-900/50 rounded-2xl border border-purple-500/20 shadow-lg relative overflow-hidden"
            >
              <FaShoppingCart className="text-4xl text-purple-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3 text-white">E-commerce Solutions</h3>
              <p className="text-gray-400 mb-4 text-sm">Powerful online stores that drive sales. Secure payments and inventory conversion optimization.</p>
              <ul className="space-y-2 text-left">
                <li className="flex items-center text-purple-400"><span className="w-2 h-2 bg-purple-400 rounded-full mr-2"></span>Secure Payments</li>
                <li className="flex items-center text-purple-400"><span className="w-2 h-2 bg-purple-400 rounded-full mr-2"></span>Inventory Management</li>
                <li className="flex items-center text-purple-400"><span className="w-2 h-2 bg-purple-400 rounded-full mr-2"></span>Mobile Commerce</li>
                <li className="flex items-center text-purple-400"><span className="w-2 h-2 bg-purple-400 rounded-full mr-2"></span>Analytics</li>
              </ul>
            </motion.div>

            {/* Card 3: SEO & Performance */}
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="p-6 bg-gray-900/50 rounded-2xl border border-green-500/20 shadow-lg relative overflow-hidden"
            >
              <FaSearch className="text-4xl text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3 text-white">SEO & Performance</h3>
              <p className="text-gray-400 mb-4 text-sm">Lightning-fast websites. Technical SEO, performance, and analytics setup.</p>
              <ul className="space-y-2 text-left">
                <li className="flex items-center text-green-400"><span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>Technical SEO</li>
                <li className="flex items-center text-green-400"><span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>Speed Optimization</li>
                <li className="flex items-center text-green-400"><span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>Analytics Setup</li>
                <li className="flex items-center text-green-400"><span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>Keyword Research</li>
              </ul>
            </motion.div>

            {/* Card 4: Maintenance & Optimization */}
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="p-6 bg-gray-900/50 rounded-2xl border border-orange-500/20 shadow-lg relative overflow-hidden"
            >
              <FaCog className="text-4xl text-orange-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3 text-white">Maintenance & Optimization</h3>
              <p className="text-gray-400 mb-4 text-sm">Ongoing support to keep your website secure, updated, and performing at its best. 24/7 monitoring and support.</p>
              <ul className="space-y-2 text-left">
                <li className="flex items-center text-orange-400"><span className="w-2 h-2 bg-orange-400 rounded-full mr-2"></span>Security Updates</li>
                <li className="flex items-center text-orange-400"><span className="w-2 h-2 bg-orange-400 rounded-full mr-2"></span>24/7 Monitoring</li>
                <li className="flex items-center text-orange-400"><span className="w-2 h-2 bg-orange-400 rounded-full mr-2"></span>Performance Tuning</li>
                <li className="flex items-center text-orange-400"><span className="w-2 h-2 bg-orange-400 rounded-full mr-2"></span>Content Updates</li>
              </ul>
            </motion.div>
          </div>
        </section>

        {/* Portfolio Section + Scroll Animation */}
        <section id="portfolio" className="py-32 text-center bg-gray-900">
          <motion.h2
            className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-10"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Portfolio
          </motion.h2>
          <motion.p 
            className="text-gray-300 max-w-2xl mx-auto text-lg mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Check out our latest projects. From e-commerce sites to AI-driven apps, we've got you covered.
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto">
            {['Project 1', 'Project 2', 'Project 3'].map((proj, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 * i }}
                className="bg-gray-800 rounded-lg p-6"
              >
                <h3 className="text-xl font-bold mb-2">{proj}</h3>
                <p className="text-gray-400">Innovative web app built with React.</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Updated Pricing Section - More Professional Spacing & Layout */}
        <section id="pricing" className="py-32 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-10">
              Pricing Plans
            </h2>
            <button
              onClick={handleCurrencyToggle}
              className="bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-2 rounded-lg mb-16 font-semibold hover:from-cyan-300 transition-all"
            >
              Switch to {currency === "ETB" ? "USD" : "ETB"}
            </button>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {[
              { name: "Standard", features: standardFeatures },
              { name: "Advanced", features: advancedFeatures },
              { name: "Enterprise", features: enterpriseFeatures }
            ].map((planData, i) => {
              const isETB = currency === "ETB";
              const price = prices[currency][i];
              const features = planData.features;
              const isPopular = planData.name === "Advanced";

              return (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 * i }}
                  key={planData.name}
                  className="bg-gray-900/50 rounded-2xl shadow-xl p-10 border border-gray-700 relative overflow-hidden"
                >
                  {isPopular && (
                    <span className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-black px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                      Popular
                    </span>
                  )}
                  <div className="text-center mb-6">
                    <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                      {planData.name}
                    </h3>
                    <p className="text-4xl font-extrabold text-cyan-400 mb-2">  {/* Reduced from 5xl to 4xl */}
                      {price}
                    </p>
                    {isETB && (
                      <p className="text-sm text-gray-500 italic">
                        Including hosting and free .com or .et domain
                      </p>
                    )}
                  </div>
                  <ul className="space-y-3 mb-8 text-left text-gray-300">
                    {features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-3 py-2">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button onClick={handleChoosePlan} className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 py-3 rounded-lg font-semibold text-lg hover:from-cyan-300 transition-all shadow-lg">
                    Choose Plan
                  </button>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Updated Contact Section - Matches Image Layout */}
        <section id="contact" className="py-32 px-6 bg-gray-900/50">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-6xl mx-auto text-center mb-12"
          >
            <h2 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4">
              Ready to Ascend?
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto text-lg">
              Let’s discuss your project and create a website that transforms your business. Get your free consultation today.
            </p>
          </motion.div>
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
            {/* Left: Contact Cards */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              {/* Call Us Card */}
              <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="bg-cyan-500 p-2 rounded-lg">
                    <FaPhone className="text-xl text-white" />
                  </div>
                  <h3 className="text-lg font-semibold">Call Us</h3>
                </div>
                <p className="text-2xl font-bold text-cyan-400">(+27) 82 579 6855</p>
                <p className="text-gray-400">(+27) 81 729 5555</p>
              </div>
              {/* Email Us Card */}
              <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="bg-purple-500 p-2 rounded-lg">
                    <FaEnvelope className="text-xl text-white" />
                  </div>
                  <h3 className="text-lg font-semibold">Email Us</h3>
                </div>
                <p className="text-lg font-semibold text-white">info@abwebsolutions.com</p>
              </div>
              {/* Availability Card */}
              <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="bg-green-500 p-2 rounded-lg">
                    <FaClock className="text-xl text-white" />
                  </div>
                  <h3 className="text-lg font-semibold">Availability</h3>
                </div>
                <p className="text-xl font-bold text-green-400">Open 24/7</p>
                <p className="text-gray-400">Always here for you</p>
              </div>
            </motion.div>
            {/* Right: Form */}
            <motion.form
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              onSubmit={handleSendMessage}
              className="space-y-6 bg-gray-800/50 p-8 rounded-xl border border-gray-700"
            >
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Full Name *" className="p-3 rounded-lg bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 col-span-2 md:col-span-1" required />
                <input type="email" placeholder="Email Address *" className="p-3 rounded-lg bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 col-span-2 md:col-span-1" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input type="tel" placeholder="Phone Number" className="p-3 rounded-lg bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 col-span-2 md:col-span-1" />
                <input type="text" placeholder="Company Name" className="p-3 rounded-lg bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 col-span-2 md:col-span-1" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <select className="p-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-cyan-400" required>
                  <option>Project Type *</option>
                  <option>Website Design</option>
                  <option>E-commerce</option>
                  <option>SEO</option>
                </select>
                <select className="p-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-cyan-400">
                  <option>Budget Range</option>
                  <option>$0 - $500</option>
                  <option>$500 - $2000</option>
                  <option>$2000+</option>
                </select>
              </div>
              <select className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-cyan-400">
                <option>Project Timeline</option>
                <option>1-3 Months</option>
                <option>3-6 Months</option>
                <option>6+ Months</option>
              </select>
              <textarea 
                rows="4" 
                placeholder="Project Details *&#10;Tell us about your project, goals, and any specific requirements..." 
                className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 resize-none" 
                required
              ></textarea>
              <button type="submit" className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 py-3 rounded-lg font-semibold text-lg hover:from-cyan-300 transition-all">
                Send Message
              </button>
            </motion.form>
          </div>
        </section>

        {/* Updated Footer - Matches Image Layout */}
        <footer className="bg-gray-900/50 border-t border-gray-700 py-12 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Logo & Tagline */}
            <div className="text-left">
              <h1 className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4">
                AB Web Solutions
              </h1>
              <p className="text-gray-400 mb-4">Elevating brands through beautiful, high-converting websites that drive real business growth.</p>
              <div className="flex space-x-4">
                <a href="#" className="text-2xl hover:text-cyan-400 transition-colors"><FaFacebook /></a>
                <a href="#" className="text-2xl hover:text-cyan-400 transition-colors"><FaTwitter /></a>
                <a href="#" className="text-2xl hover:text-cyan-400 transition-colors"><FaInstagram /></a>
                <a href="#" className="text-2xl hover:text-cyan-400 transition-colors"><FaLinkedin /></a>
              </div>
            </div>
            {/* Services */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Web Design</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">E-commerce</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">SEO Optimization</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Website Maintenance</a></li>
              </ul>
            </div>
            {/* Company */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Our Portfolio</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Testimonials</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Contact</a></li>
              </ul>
            </div>
            {/* Support */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">24/7 Support</a></li>
              </ul>
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                onClick={handleGetStarted}
                className="mt-4 bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 rounded-lg font-semibold hover:from-cyan-300 transition-all w-full md:w-auto"
              >
                Get Started
              </motion.button>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} AB Web Solutions — All Rights Reserved.
          </div>
        </footer>
      </div>
    </div>
  );
}