import React, { useState, useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

const Services = () => {
  const [activeService, setActiveService] = useState(0)
  const [isExpanded, setIsExpanded] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [15, 0, -15])
  const y = useTransform(scrollYProgress, [0, 1], [50, -50])

  const services = [
    {
      id: 1,
      title: "Web Development",
      icon: "🌐",
      description: "Custom websites and web applications built with modern technologies",
      details: "We create responsive, fast, and secure websites using React, Vue.js, Node.js, and other cutting-edge technologies. Our team ensures your web presence is optimized for performance and user experience.",
      features: [
        "Responsive Design",
        "SEO Optimization", 
        "Performance Tuning",
        "Security Implementation",
        "Content Management Systems"
      ],
      price: "Starting from $2,500"
    },
    {
      id: 2,
      title: "Mobile App Development",
      icon: "📱",
      description: "Native and cross-platform mobile applications for iOS and Android",
      details: "We develop mobile apps that provide exceptional user experiences across all devices. From concept to deployment, we handle every aspect of mobile app development.",
      features: [
        "iOS & Android Apps",
        "Cross-platform Solutions",
        "App Store Optimization",
        "Push Notifications",
        "Offline Functionality"
      ],
      price: "Starting from $5,000"
    },
    {
      id: 3,
      title: "Cloud Solutions",
      icon: "☁️",
      description: "Scalable cloud infrastructure and migration services",
      details: "Transform your business with our cloud solutions. We help you migrate to the cloud, optimize costs, and ensure high availability and security.",
      features: [
        "AWS/Azure/GCP Setup",
        "Cloud Migration",
        "Cost Optimization",
        "Security & Compliance",
        "24/7 Monitoring"
      ],
      price: "Starting from $1,500/month"
    },
    {
      id: 4,
      title: "AI & Machine Learning",
      icon: "🤖",
      description: "Intelligent solutions powered by artificial intelligence",
      details: "Leverage the power of AI to automate processes, gain insights from data, and create intelligent applications that learn and adapt.",
      features: [
        "Machine Learning Models",
        "Data Analytics",
        "Predictive Analytics",
        "Natural Language Processing",
        "Computer Vision"
      ],
      price: "Starting from $10,000"
    },
    {
      id: 5,
      title: "Cybersecurity",
      icon: "🔒",
      description: "Comprehensive security solutions to protect your digital assets",
      details: "Safeguard your business with our comprehensive cybersecurity services. We provide end-to-end security solutions tailored to your needs.",
      features: [
        "Security Audits",
        "Penetration Testing",
        "Incident Response",
        "Security Training",
        "Compliance Management"
      ],
      price: "Starting from $3,000"
    },
    {
      id: 6,
      title: "Consulting & Training",
      icon: "💼",
      description: "Expert guidance and training for your technology initiatives",
      details: "Get expert guidance on your technology strategy, digital transformation, and team training. We help you make informed decisions and build internal capabilities.",
      features: [
        "Technology Strategy",
        "Digital Transformation",
        "Team Training",
        "Process Optimization",
        "Best Practices"
      ],
      price: "Starting from $200/hour"
    }
  ]

  const scrollToContact = () => {
    const contactSection = document.querySelector('#contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-primary-600">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive technology solutions to help your business grow and succeed
          </p>
        </motion.div>

        {/* Enhanced Services Grid */}
        <motion.div 
          style={{ y, rotateX }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ 
                opacity: 0, 
                y: 80, 
                rotateY: 45,
                scale: 0.9
              }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                rotateY: 0,
                scale: 1
              } : { 
                opacity: 0, 
                y: 80, 
                rotateY: 45,
                scale: 0.9
              }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.15,
                type: "spring",
                stiffness: 80
              }}
              whileHover={{ 
                y: -15, 
                scale: 1.05,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.95 }}
              className={`bg-white rounded-xl shadow-lg p-6 cursor-pointer transition-all duration-500 group ${
                activeService === service.id 
                  ? 'ring-2 ring-primary-500 shadow-2xl scale-105' 
                  : 'hover:shadow-2xl'
              }`}
              onClick={() => setActiveService(service.id)}
            >
              <div className="text-center mb-4">
                <div className="text-4xl mb-3">{service.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
              
              <div className="space-y-3">
                <div className="text-center">
                  <span className="text-2xl font-bold text-primary-600">{service.price}</span>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-primary-600 text-white py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-300"
                >
                  Learn More
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Active Service Details */}
        <motion.div
          key={activeService}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gray-50 rounded-xl p-8 mb-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {services[activeService].title}
              </h3>
              <p className="text-gray-600 mb-6">
                {services[activeService].details}
              </p>
              <div className="text-3xl font-bold text-primary-600 mb-6">
                {services[activeService].price}
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Key Features:</h4>
              <ul className="space-y-2">
                {services[activeService].features.map((feature, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-center text-gray-600"
                  >
                    <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors duration-300"
            >
              Get Started Today
            </motion.button>
          </div>
        </motion.div>

        {/* Scroll to Contact */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToContact}
            className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors duration-300"
          >
            Contact Us for More Information
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Services

