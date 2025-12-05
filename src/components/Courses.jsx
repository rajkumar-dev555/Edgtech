import React, { useState, useEffect, useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useStaggeredAnimation } from '../hooks/useScrollAnimation'

const Courses = () => {
  const [visibleCourses, setVisibleCourses] = useState(3)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [staggerRef, staggerVisible, staggerItems] = useStaggeredAnimation(6, 200)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8])

  const courses = [
    {
      id: 1,
      title: "Web Development Fundamentals",
      description: "Learn HTML, CSS, JavaScript and modern frameworks like React and Vue.js",
      duration: "12 weeks",
      level: "Beginner",
      price: "$299",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&h=300&fit=crop",
      features: ["HTML/CSS", "JavaScript", "React", "Node.js", "Database"]
    },
    {
      id: 2,
      title: "Data Science & AI",
      description: "Master Python, machine learning, and artificial intelligence concepts",
      duration: "16 weeks",
      level: "Intermediate",
      price: "$499",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=500&h=300&fit=crop",
      features: ["Python", "Machine Learning", "Deep Learning", "Data Analysis", "AI Ethics"]
    },
    {
      id: 3,
      title: "Cloud Computing",
      description: "AWS, Azure, and Google Cloud Platform mastery for modern applications",
      duration: "14 weeks",
      level: "Intermediate",
      price: "$399",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&h=300&fit=crop",
      features: ["AWS", "Azure", "Docker", "Kubernetes", "DevOps"]
    },
    {
      id: 4,
      title: "Cybersecurity",
      description: "Protect systems and networks from digital attacks and threats",
      duration: "18 weeks",
      level: "Advanced",
      price: "$599",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&h=300&fit=crop",
      features: ["Ethical Hacking", "Network Security", "Cryptography", "Incident Response", "Risk Assessment"]
    },
    {
      id: 5,
      title: "Mobile App Development",
      description: "Build iOS and Android apps using React Native and Flutter",
      duration: "15 weeks",
      level: "Intermediate",
      price: "$449",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&h=300&fit=crop",
      features: ["React Native", "Flutter", "iOS", "Android", "App Store"]
    },
    {
      id: 6,
      title: "Blockchain Development",
      description: "Learn smart contracts, DeFi, and blockchain technology",
      duration: "20 weeks",
      level: "Advanced",
      price: "$699",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=500&h=300&fit=crop",
      features: ["Solidity", "Ethereum", "Smart Contracts", "DeFi", "NFTs"]
    }
  ]

  const loadMoreCourses = () => {
    setVisibleCourses(prev => Math.min(prev + 3, courses.length))
  }

  const scrollToServices = () => {
    const servicesSection = document.querySelector('#services')
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="courses" className="py-20 bg-gray-50">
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
            Our <span className="text-primary-600">Courses</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive technology courses designed to advance your career and skills
          </p>
        </motion.div>

        {/* Enhanced Courses Grid */}
        <motion.div 
          ref={staggerRef}
          style={{ y, scale }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        >
          {courses.slice(0, visibleCourses).map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ 
                opacity: 0, 
                y: 100, 
                rotateX: 45,
                scale: 0.8
              }}
              animate={staggerVisible ? { 
                opacity: 1, 
                y: 0, 
                rotateX: 0,
                scale: 1
              } : { 
                opacity: 0, 
                y: 100, 
                rotateX: 45,
                scale: 0.8
              }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: -10, 
                scale: 1.05,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    course.level === 'Beginner' 
                      ? 'bg-green-100 text-green-800'
                      : course.level === 'Intermediate'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {course.level}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
                <p className="text-gray-600 mb-4">{course.description}</p>
                
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm text-gray-500">{course.duration}</span>
                  <span className="text-2xl font-bold text-primary-600">{course.price}</span>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {course.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-300"
                >
                  Enroll Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Load More Button */}
        {visibleCourses < courses.length && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={loadMoreCourses}
              className="px-8 py-3 bg-white border-2 border-primary-600 text-primary-600 font-semibold rounded-lg hover:bg-primary-600 hover:text-white transition-all duration-300"
            >
              Load More Courses
            </motion.button>
          </motion.div>
        )}

        {/* Scroll to Services */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToServices}
            className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors duration-300"
          >
            Explore Our Services
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Courses

