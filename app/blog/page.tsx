'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Calendar, User, Tag, Search, ArrowRight } from 'lucide-react'

// Mock blog data
const blogPosts = [
  {
    id: 1,
    title: 'The Benefits of Organic Farming for Livestock Health',
    excerpt: 'Discover how organic farming practices can significantly improve the health and productivity of your cattle herd.',
    content: 'Organic farming has revolutionized the way we approach livestock health...',
    author: 'Dr. Sarah Johnson',
    date: '2024-01-15',
    category: 'Health & Nutrition',
    image: '/blog-organic.jpg',
    readTime: '5 min read',
    tags: ['Organic Farming', 'Health', 'Nutrition'],
    featured: true
  },
  {
    id: 2,
    title: 'Understanding Cattle Breeding: Best Practices for Ethiopian Farmers',
    excerpt: 'Learn about modern breeding techniques and how they can improve your herd quality and farm profitability.',
    content: 'Cattle breeding is both an art and a science...',
    author: 'Ahmed Hassan',
    date: '2024-01-10',
    category: 'Breeding',
    image: '/blog-breeding.jpg',
    readTime: '7 min read',
    tags: ['Breeding', 'Genetics', 'Profitability'],
    featured: false
  },
  {
    id: 3,
    title: 'Seasonal Care Tips for Your Cattle During Ethiopian Climate Changes',
    excerpt: 'Essential tips for maintaining cattle health through Ethiopia\'s diverse climate zones and seasonal changes.',
    content: 'Ethiopia\'s diverse climate presents unique challenges...',
    author: 'Tigist Haile',
    date: '2024-01-08',
    category: 'Care & Maintenance',
    image: '/blog-seasonal.jpg',
    readTime: '6 min read',
    tags: ['Seasonal Care', 'Climate', 'Health'],
    featured: false
  },
  {
    id: 4,
    title: 'The Economic Impact of Vet-Checked Livestock in Ethiopia',
    excerpt: 'How veterinary certification is transforming the livestock market and improving farmer incomes.',
    content: 'The livestock industry in Ethiopia has seen remarkable growth...',
    author: 'Dr. Dawit Mengistu',
    date: '2024-01-05',
    category: 'Market Insights',
    image: '/blog-economic.jpg',
    readTime: '8 min read',
    tags: ['Economics', 'Veterinary', 'Market'],
    featured: false
  },
  {
    id: 5,
    title: 'Sustainable Farming: Reducing Environmental Impact in Cattle Production',
    excerpt: 'Explore sustainable practices that minimize environmental impact while maintaining herd productivity.',
    content: 'Sustainability in cattle farming is crucial for the future...',
    author: 'Environmental Specialist',
    date: '2024-01-03',
    category: 'Sustainability',
    image: '/blog-sustainable.jpg',
    readTime: '6 min read',
    tags: ['Sustainability', 'Environment', 'Farming'],
    featured: false
  },
  {
    id: 6,
    title: 'Festival Preparation: Getting Your Livestock Ready for Eid al-Adha',
    excerpt: 'Complete guide to preparing your cattle for religious festivals and ensuring they meet traditional requirements.',
    content: 'Festival preparation requires careful planning...',
    author: 'Cultural Advisor',
    date: '2024-01-01',
    category: 'Festivals',
    image: '/blog-festival.jpg',
    readTime: '4 min read',
    tags: ['Festivals', 'Preparation', 'Culture'],
    featured: false
  }
]

const categories = ['All', 'Health & Nutrition', 'Breeding', 'Care & Maintenance', 'Market Insights', 'Sustainability', 'Festivals']

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const featuredPost = blogPosts.find(post => post.featured)
  const regularPosts = filteredPosts.filter(post => !post.featured)

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />

      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/80 to-green-800/80 z-10"></div>
        <Image
          src="https://picsum.photos/1200/600?random=3"
          alt="Blog hero"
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
            CowFarm Blog
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Insights, tips, and stories from the world of livestock farming
          </motion.p>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Featured Article</h2>
            </div>

            <motion.div
              className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="md:flex">
                <div className="md:w-1/2">
                  <div className="relative h-64 md:h-full">
                    <Image
                      src={`https://picsum.photos/600/400?random=${featuredPost.id + 10}`}
                      alt={featuredPost.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="md:w-1/2 p-8">
                  <div className="flex items-center mb-4">
                    <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm font-medium">
                      {featuredPost.category}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{featuredPost.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">{featuredPost.excerpt}</p>

                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <User size={16} className="mr-1" />
                    <span className="mr-4">{featuredPost.author}</span>
                    <Calendar size={16} className="mr-1" />
                    <span className="mr-4">{new Date(featuredPost.date).toLocaleDateString()}</span>
                    <span>{featuredPost.readTime}</span>
                  </div>

                  <Link
                    href={`/blog/${featuredPost.id}`}
                    className="inline-flex items-center bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors duration-200 font-semibold"
                  >
                    Read Full Article <ArrowRight className="ml-2" size={20} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Filters and Search */}
      <section className="py-8 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg transition-colors duration-200 ${
                    selectedCategory === category
                      ? 'bg-green-600 text-white'
                      : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post, index) => (
              <motion.article
                key={post.id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="relative h-48">
                  <Image
                    src={`https://picsum.photos/400/300?random=${post.id + 20}`}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-green-600 text-white px-2 py-1 rounded text-xs font-medium">
                    {post.category}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white line-clamp-2">{post.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">{post.excerpt}</p>

                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <User size={14} className="mr-1" />
                    <span className="mr-3">{post.author}</span>
                    <Calendar size={14} className="mr-1" />
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">{post.readTime}</span>
                    <Link
                      href={`/blog/${post.id}`}
                      className="text-green-600 hover:text-green-700 font-medium text-sm flex items-center"
                    >
                      Read More <ArrowRight size={16} className="ml-1" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {regularPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400 text-lg">No articles found matching your criteria.</p>
              <button
                onClick={() => {
                  setSelectedCategory('All')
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

      {/* Newsletter Signup */}
      <section className="py-16 bg-green-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            className="text-3xl font-bold mb-4"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Stay Updated with Latest Farming Insights
          </motion.h2>
          <motion.p
            className="text-xl mb-8 text-green-100 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Subscribe to our newsletter for expert tips, market insights, and the latest in livestock farming.
          </motion.p>

          <motion.div
            className="max-w-md mx-auto flex gap-4"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-green-600 px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-semibold">
              Subscribe
            </button>
          </motion.div>
        </div>
      </section>

      {/* Popular Tags */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Popular Topics</h2>
            <p className="text-gray-600 dark:text-gray-300">Explore articles by topic</p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {['Organic Farming', 'Health', 'Breeding', 'Nutrition', 'Sustainability', 'Market Trends', 'Festivals', 'Care Tips'].map((tag, index) => (
              <motion.button
                key={tag}
                className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-full hover:bg-green-100 dark:hover:bg-green-900 hover:text-green-700 dark:hover:text-green-300 transition-colors duration-200"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                onClick={() => setSearchTerm(tag)}
              >
                {tag}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
