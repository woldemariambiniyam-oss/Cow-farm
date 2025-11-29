'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Truck, Stethoscope, Heart, Scissors, Users, MapPin, Phone, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: Truck,
    title: 'Nationwide Delivery',
    description: 'Safe and reliable transportation of livestock across Ethiopia with specialized vehicles and experienced handlers.',
    features: ['Temperature-controlled transport', 'GPS tracking', '24/7 monitoring', 'Insurance coverage'],
    image: '/service-delivery.jpg'
  },
  {
    icon: Stethoscope,
    title: 'Veterinary Certification',
    description: 'Comprehensive health checks and certification by licensed veterinarians before and after every transaction.',
    features: ['Full health examination', 'Vaccination records', 'Disease screening', 'Health certificates'],
    image: '/service-vet.jpg'
  },
  {
    icon: Heart,
    title: 'Premium Feeding Program',
    description: 'Expert nutrition plans and feeding programs to ensure optimal health and productivity of your livestock.',
    features: ['Customized feed plans', 'Nutritional supplements', 'Weight management', 'Health monitoring'],
    image: '/service-feeding.jpg'
  },
  {
    icon: Scissors,
    title: 'Festival Preparation',
    description: 'Specialized grooming and preparation services for Eid al-Adha and other cultural celebrations.',
    features: ['Traditional grooming', 'Health optimization', 'Documentation', 'Delivery coordination'],
    image: '/service-festival.jpg'
  },
  {
    icon: Users,
    title: 'Breeding Consultation',
    description: 'Expert advice on breeding programs, genetic selection, and herd management from agricultural specialists.',
    features: ['Genetic counseling', 'Breeding programs', 'Herd management', 'Performance tracking'],
    image: '/service-breeding.jpg'
  },
  {
    icon: MapPin,
    title: 'Farm Visits & Inspections',
    description: 'On-site farm evaluations, livestock assessments, and personalized recommendations for your farming operations.',
    features: ['Farm assessments', 'Livestock evaluation', 'Improvement recommendations', 'Follow-up visits'],
    image: '/service-farm.jpg'
  }
]

const testimonials = [
  {
    name: 'Ahmed Hassan',
    location: 'Dire Dawa',
    service: 'Nationwide Delivery',
    quote: 'The delivery service was exceptional. My cow arrived in perfect condition, and the tracking system kept me updated throughout the journey.'
  },
  {
    name: 'Sara Mohammed',
    location: 'Hawassa',
    service: 'Veterinary Certification',
    quote: 'The thorough health check gave me complete peace of mind. The certification process was professional and comprehensive.'
  },
  {
    name: 'Dawit Kebede',
    location: 'Bahir Dar',
    service: 'Premium Feeding Program',
    quote: 'The feeding program transformed my herd\'s health. My cows are more productive and healthier than ever before.'
  }
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />

      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/80 to-green-800/80 z-10"></div>
        <Image
          src="https://picsum.photos/1200/600?random=6"
          alt="Services hero"
          fill
          className="object-cover"
          priority
        />
        <div className="relative z-20 text-center text-white px-4">
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-4"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Our Services
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Comprehensive livestock care and support services
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">What We Offer</h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              From delivery to veterinary care, we provide end-to-end services to ensure your livestock's health and your satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="relative h-48">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-green-600 text-white p-3 rounded-full">
                    <service.icon size={24} />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">{service.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">{service.description}</p>

                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-gray-600 dark:text-gray-300">
                        <ArrowRight size={16} className="text-green-600 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors duration-200 font-semibold">
                    Learn More
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Why Choose Our Services?</h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              We combine expertise, technology, and care to deliver exceptional livestock services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-green-100 dark:bg-green-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Stethoscope className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Expert Professionals</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Our team consists of certified veterinarians, agricultural experts, and experienced handlers.
              </p>
            </motion.div>

            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="bg-green-100 dark:bg-green-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Animal-First Approach</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Every service prioritizes animal welfare, health, and stress-free experiences.
              </p>
            </motion.div>

            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="bg-green-100 dark:bg-green-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">24/7 Support</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Round-the-clock customer support and emergency services for peace of mind.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">What Our Customers Say</h2>
            <p className="text-gray-600 dark:text-gray-300">Real experiences from farmers who trust our services</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="mb-4">
                  <p className="text-gray-600 dark:text-gray-300 italic">"{testimonial.quote}"</p>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gray-300 dark:bg-gray-600 rounded-full mr-4"></div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">{testimonial.location}</p>
                    <p className="text-green-600 text-sm">{testimonial.service}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            className="text-3xl font-bold mb-4"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Ready to Experience Our Services?
          </motion.h2>
          <motion.p
            className="text-xl mb-8 text-green-100"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Contact us today to discuss your livestock care needs
          </motion.p>
          <motion.button
            className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Get Started
          </motion.button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
