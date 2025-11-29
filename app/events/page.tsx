'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Calendar, Clock, MapPin, Users, Star, Filter, Search } from 'lucide-react'

// Mock data - replace with API calls
const events = [
  {
    id: 1,
    title: 'Eid al-Adha 2024 Special',
    type: 'Festival',
    date: '2024-06-15',
    time: 'Sunrise to Sunset',
    location: 'Nationwide',
    description: 'Special selection of premium cows for Eid al-Adha celebrations. All animals are specially prepared and blessed according to Islamic traditions.',
    image: '/event-eid.jpg',
    featured: true,
    countdown: true,
    specialOffers: ['10% discount on bulk purchases', 'Free delivery within Addis Ababa', 'Veterinary certificates included'],
    availableCows: 45
  },
  {
    id: 2,
    title: 'Wedding Season Collection',
    type: 'Ceremony',
    date: '2024-07-01',
    time: 'All Day',
    location: 'Major Cities',
    description: 'Elegant and healthy cows perfect for wedding ceremonies and traditional celebrations.',
    image: '/event-wedding.jpg',
    featured: false,
    countdown: false,
    specialOffers: ['Custom grooming services', 'Delivery coordination', 'Ceremony packages'],
    availableCows: 28
  },
  {
    id: 3,
    title: 'Meskel Festival Animals',
    type: 'Cultural',
    date: '2024-09-27',
    time: 'Festival Week',
    location: 'Northern Ethiopia',
    description: 'Traditional animals for Meskel celebrations, blessed and prepared according to Orthodox Christian customs.',
    image: '/event-meskel.jpg',
    featured: false,
    countdown: false,
    specialOffers: ['Traditional blessings included', 'Cultural preparation', 'Regional delivery'],
    availableCows: 32
  },
  {
    id: 4,
    title: 'Timket (Epiphany) Collection',
    type: 'Religious',
    date: '2024-01-19',
    time: 'Festival Period',
    location: 'Lalibela & Gondar',
    description: 'Specially selected animals for Timket celebrations, following traditional Ethiopian Orthodox customs.',
    image: '/event-timket.jpg',
    featured: false,
    countdown: false,
    specialOffers: ['Priest blessings', 'Traditional preparation', 'Festival packages'],
    availableCows: 18
  },
  {
    id: 5,
    title: 'Genna (Christmas) Livestock',
    type: 'Holiday',
    date: '2024-01-07',
    time: 'Christmas Week',
    location: 'Nationwide',
    description: 'Joyful selection of healthy animals for Genna celebrations and family gatherings.',
    image: '/event-genna.jpg',
    featured: false,
    countdown: false,
    specialOffers: ['Family packages', 'Holiday decorations', 'Group discounts'],
    availableCows: 52
  },
  {
    id: 6,
    title: 'Village Festival Supply',
    type: 'Community',
    date: '2024-08-15',
    time: 'Summer Season',
    location: 'Rural Areas',
    description: 'Reliable livestock supply for village festivals and community celebrations throughout the summer.',
    image: '/event-village.jpg',
    featured: false,
    countdown: false,
    specialOffers: ['Community pricing', 'Bulk discounts', 'Local delivery'],
    availableCows: 67
  }
]

const eventTypes = ['All', 'Festival', 'Ceremony', 'Cultural', 'Religious', 'Holiday', 'Community']

export default function EventsPage() {
  const [selectedType, setSelectedType] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  const filteredEvents = events.filter(event => {
    const matchesType = selectedType === 'All' || event.type === selectedType
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesType && matchesSearch
  })

  // Countdown timer for featured event
  useEffect(() => {
    const featuredEvent = events.find(event => event.countdown)
    if (featuredEvent) {
      const targetDate = new Date(featuredEvent.date).getTime()

      const timer = setInterval(() => {
        const now = new Date().getTime()
        const difference = targetDate - now

        if (difference > 0) {
          setTimeLeft({
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
            minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
            seconds: Math.floor((difference % (1000 * 60)) / 1000)
          })
        }
      }, 1000)

      return () => clearInterval(timer)
    }
  }, [])

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />

      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/80 to-green-800/80 z-10"></div>
        <Image
          src="https://picsum.photos/1200/600?random=4"
          alt="Events hero"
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
            Events & Floges
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Special livestock for festivals and celebrations
          </motion.p>
        </div>
      </section>

      {/* Featured Event Countdown */}
      {events.find(event => event.countdown) && (
        <section className="py-12 bg-green-600 text-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Next Major Event</h2>
              <p className="text-green-100">Eid al-Adha 2024 - Special Preparation</p>
            </div>

            <div className="flex justify-center space-x-4">
              <div className="text-center">
                <div className="text-4xl font-bold">{timeLeft.days}</div>
                <div className="text-green-100">Days</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold">{timeLeft.hours}</div>
                <div className="text-green-100">Hours</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold">{timeLeft.minutes}</div>
                <div className="text-green-100">Minutes</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold">{timeLeft.seconds}</div>
                <div className="text-green-100">Seconds</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Filters and Search */}
      <section className="py-8 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {eventTypes.map(type => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-4 py-2 rounded-lg transition-colors duration-200 ${
                    selectedType === type
                      ? 'bg-green-600 text-white'
                      : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event, index) => (
              <motion.div
                key={event.id}
                className={`bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200 ${
                  event.featured ? 'ring-2 ring-green-500' : ''
                }`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="relative h-48">
                  <Image
                    src={`https://picsum.photos/400/300?random=${event.id + 30}`}
                    alt={event.title}
                    fill
                    className="object-cover"
                  />
                  {event.featured && (
                    <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-sm font-bold">
                      FEATURED
                    </div>
                  )}
                  <div className="absolute top-2 right-2 bg-green-600 text-white px-2 py-1 rounded text-sm font-medium">
                    {event.type}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{event.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">{event.description}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-gray-500 dark:text-gray-400">
                      <Calendar size={16} className="mr-2" />
                      {new Date(event.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                    <div className="flex items-center text-gray-500 dark:text-gray-400">
                      <Clock size={16} className="mr-2" />
                      {event.time}
                    </div>
                    <div className="flex items-center text-gray-500 dark:text-gray-400">
                      <MapPin size={16} className="mr-2" />
                      {event.location}
                    </div>
                    <div className="flex items-center text-gray-500 dark:text-gray-400">
                      <Users size={16} className="mr-2" />
                      {event.availableCows} cows available
                    </div>
                  </div>

                  {event.specialOffers.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Special Offers:</h4>
                      <ul className="space-y-1">
                        {event.specialOffers.slice(0, 2).map((offer, i) => (
                          <li key={i} className="text-sm text-green-600 dark:text-green-400 flex items-center">
                            <Star size={12} className="mr-1" />
                            {offer}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <Link
                    href={`/events/${event.id}`}
                    className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors duration-200 font-semibold text-center block"
                  >
                    View Event Details
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredEvents.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400 text-lg">No events found matching your criteria.</p>
              <button
                onClick={() => {
                  setSelectedType('All')
                  setSearchTerm('')
                }}
                className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            className="text-3xl font-bold mb-4 text-gray-900 dark:text-white"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Need Livestock for Your Event?
          </motion.h2>
          <motion.p
            className="text-xl mb-8 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Contact us for custom event planning and special livestock arrangements
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link
              href="/contact"
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200"
            >
              Contact Us
            </Link>
            <Link
              href="/products"
              className="border-2 border-green-600 text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 dark:hover:bg-green-900 transition-colors duration-200"
            >
              Browse Available Cows
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
