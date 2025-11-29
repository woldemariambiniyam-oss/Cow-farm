'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Award, Users, Truck, Heart, Target, Shield, Leaf, Clock } from 'lucide-react'

const teamMembers = [
  { name: 'Abebe Kebede', role: 'Founder & CEO', image: '/team1.jpg' },
  { name: 'Tigist Haile', role: 'Veterinary Director', image: '/team2.jpg' },
  { name: 'Dawit Mengistu', role: 'Operations Manager', image: '/team3.jpg' },
  { name: 'Hanan Ahmed', role: 'Customer Relations', image: '/team4.jpg' },
]

const timeline = [
  { year: '2018', event: 'CowFarm founded with vision to modernize cattle trading' },
  { year: '2019', event: 'Launched first online platform for cow sales' },
  { year: '2020', event: 'Expanded to nationwide delivery network' },
  { year: '2021', event: 'Integrated Chapa payment system for secure transactions' },
  { year: '2022', event: 'Reached 10,000+ satisfied customers milestone' },
  { year: '2023', event: 'Introduced advanced vet-checking and health certification' },
]

const values = [
  { icon: Shield, title: 'Trust & Transparency', desc: 'Every transaction is transparent with verified sellers and buyers' },
  { icon: Heart, title: 'Animal Welfare', desc: 'Committed to ethical treatment and care of all animals' },
  { icon: Leaf, title: 'Sustainability', desc: 'Promoting sustainable farming practices across Ethiopia' },
  { icon: Users, title: 'Community Focus', desc: 'Supporting local farmers and strengthening agricultural communities' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />

      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/80 to-green-800/80 z-10"></div>
        <Image
          src="https://picsum.photos/1200/600?random=1&blur=1"
          alt="Farm landscape"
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
            About CowFarm
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Revolutionizing cattle trading in Ethiopia since 2018
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Our Story</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Founded in 2018, CowFarm emerged from a simple yet powerful vision: to modernize the traditional cattle trading industry in Ethiopia. We recognized that farmers and buyers were missing out on efficient, transparent, and secure ways to trade livestock.
              </p>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                What started as a small platform connecting local farmers has grown into Ethiopia's most trusted online cattle marketplace. We've facilitated thousands of successful transactions, built lasting relationships with farmers across the country, and established ourselves as the gold standard for livestock commerce.
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                Today, CowFarm continues to innovate, integrating cutting-edge technology like Chapa payments, advanced veterinary verification, and nationwide delivery networks to serve our growing community of farmers, butchers, and livestock enthusiasts.
              </p>
            </motion.div>

            <motion.div
              className="relative h-96"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Image
                src="https://picsum.photos/800/600?random=2"
                alt="Farm story"
                fill
                className="object-cover rounded-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Our Values</h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              These core principles guide everything we do, from how we treat our animals to how we serve our customers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="text-center"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="bg-green-100 dark:bg-green-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">{value.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Our Journey</h2>
            <p className="text-gray-600 dark:text-gray-300">Milestones that shaped CowFarm's growth</p>
          </div>

          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                className="flex items-center mb-8"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex-shrink-0 w-20 h-20 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {item.year}
                </div>
                <div className="ml-6">
                  <p className="text-gray-600 dark:text-gray-300">{item.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Meet Our Team</h2>
            <p className="text-gray-600 dark:text-gray-300">The passionate people behind CowFarm's success</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                className="text-center"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <Image
                    src={`https://picsum.photos/200/200?random=${member.name.toLowerCase().replace(' ', '')}`}
                    alt={member.name}
                    fill
                    className="object-cover rounded-full"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-1 text-gray-900 dark:text-white">{member.name}</h3>
                <p className="text-gray-600 dark:text-gray-300">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Health & Safety */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Health & Safety Standards</h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              We maintain the highest standards for animal health, transportation, and welfare.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Award className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Certified Veterinarians</h3>
              <p className="text-gray-600 dark:text-gray-300">
                All animals undergo thorough veterinary examination by certified professionals before listing.
              </p>
            </motion.div>

            <motion.div
              className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Truck className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Safe Transportation</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Our fleet of specialized vehicles ensures stress-free transport with proper ventilation and care.
              </p>
            </motion.div>

            <motion.div
              className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Clock className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">24/7 Monitoring</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Continuous health monitoring and immediate response to any concerns during transit or storage.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-green-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-4xl font-bold mb-2">10,000+</div>
              <div className="text-green-100">Happy Customers</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="text-4xl font-bold mb-2">5,000+</div>
              <div className="text-green-100">Cows Sold</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-green-100">Partner Farms</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="text-4xl font-bold mb-2">99%</div>
              <div className="text-green-100">Satisfaction Rate</div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
