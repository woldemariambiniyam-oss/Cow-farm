'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Star, MapPin, Filter, Search, Heart, ShoppingCart, SlidersHorizontal, X, CheckCircle, Grid, List, SortAsc } from 'lucide-react'

const products = [
  { id: 1, name: 'Holstein Dairy Cow', breed: 'Holstein', price: 2500, location: 'Addis Ababa', rating: 4.8, image: '/cow1.jpg', verified: true, age: '3 years', weight: '600kg', category: 'Dairy' },
  { id: 2, name: 'Angus Beef Cow', breed: 'Angus', price: 1800, location: 'Dire Dawa', rating: 4.9, image: '/cow2.jpg', verified: true, age: '2.5 years', weight: '550kg', category: 'Beef' },
  { id: 3, name: 'Jersey Milk Cow', breed: 'Jersey', price: 2200, location: 'Hawassa', rating: 4.7, image: '/cow3.jpg', verified: true, age: '4 years', weight: '450kg', category: 'Dairy' },
  { id: 4, name: 'Brahman Bull', breed: 'Brahman', price: 3200, location: 'Mekelle', rating: 5.0, image: '/cow4.jpg', verified: true, age: '5 years', weight: '800kg', category: 'Bull' },
  { id: 5, name: 'Simmental Cow', breed: 'Simmental', price: 2800, location: 'Bahir Dar', rating: 4.6, image: '/cow1.jpg', verified: false, age: '3.5 years', weight: '650kg', category: 'Beef' },
  { id: 6, name: 'Hereford Beef Cow', breed: 'Hereford', price: 2100, location: 'Gondar', rating: 4.8, image: '/cow2.jpg', verified: true, age: '2 years', weight: '500kg', category: 'Beef' },
  { id: 7, name: 'Guernsey Cow', breed: 'Guernsey', price: 2400, location: 'Jimma', rating: 4.5, image: '/cow3.jpg', verified: true, age: '4.5 years', weight: '480kg', category: 'Dairy' },
  { id: 8, name: 'Charolais Bull', breed: 'Charolais', price: 3500, location: 'Awassa', rating: 4.9, image: '/cow4.jpg', verified: true, age: '6 years', weight: '900kg', category: 'Bull' },
  { id: 9, name: 'Brown Swiss Cow', breed: 'Brown Swiss', price: 2600, location: 'Dessie', rating: 4.7, image: '/cow1.jpg', verified: true, age: '3 years', weight: '620kg', category: 'Dairy' },
  { id: 10, name: 'Limousin Bull', breed: 'Limousin', price: 3800, location: 'Shashemene', rating: 4.8, image: '/cow2.jpg', verified: true, age: '4 years', weight: '850kg', category: 'Bull' },
  { id: 11, name: 'Ayrshire Cow', breed: 'Ayrshire', price: 2300, location: 'Debre Markos', rating: 4.6, image: '/cow3.jpg', verified: false, age: '2.5 years', weight: '520kg', category: 'Dairy' },
  { id: 12, name: 'Texas Longhorn', breed: 'Texas Longhorn', price: 2900, location: 'Jijiga', rating: 4.9, image: '/cow4.jpg', verified: true, age: '3.5 years', weight: '580kg', category: 'Special' },
]

const categories = [
  { name: 'All Categories', count: 89, icon: '🐄' },
  { name: 'Dairy Cows', count: 45, icon: '🥛' },
  { name: 'Beef Cows', count: 32, icon: '🥩' },
  { name: 'Bulls', count: 12, icon: '🐂' },
  { name: 'Calves', count: 67, icon: '🐮' },
  { name: 'Special Breeds', count: 8, icon: '⭐' },
]

const locations = [
  'All Locations', 'Addis Ababa', 'Dire Dawa', 'Hawassa', 'Mekelle', 'Bahir Dar', 'Gondar', 'Jimma', 'Awassa', 'Dessie', 'Shashemene'
]

export default function ProductsPage() {
  const [filteredProducts, setFilteredProducts] = useState(products)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('featured')
  const [showFilters, setShowFilters] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [selectedLocation, setSelectedLocation] = useState('All Locations')
  const [priceRange, setPriceRange] = useState([0, 5000])
  const [favorites, setFavorites] = useState<number[]>([])

  useEffect(() => {
    let filtered = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.breed.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === 'All Categories' ||
                             (selectedCategory === 'Dairy Cows' && product.category === 'Dairy') ||
                             (selectedCategory === 'Beef Cows' && product.category === 'Beef') ||
                             (selectedCategory === 'Bulls' && product.category === 'Bull') ||
                             (selectedCategory === 'Calves' && product.category === 'Calf') ||
                             (selectedCategory === 'Special Breeds' && product.category === 'Special')
      const matchesLocation = selectedLocation === 'All Locations' || product.location === selectedLocation
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]

      return matchesSearch && matchesCategory && matchesLocation && matchesPrice
    })

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        // Assuming newer products have higher IDs
        filtered.sort((a, b) => b.id - a.id)
        break
      default:
        // Featured - keep original order
        break
    }

    setFilteredProducts(filtered)
  }, [searchQuery, selectedCategory, selectedLocation, priceRange, sortBy])

  const toggleFavorite = (productId: number) => {
    setFavorites(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 via-green-700 to-green-800 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="relative container mx-auto px-4">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Premium Livestock Marketplace</h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Discover verified, vet-checked cattle from Ethiopia's finest farms
            </p>

            {/* Enhanced Search Bar */}
            <motion.div
              className="max-w-2xl mx-auto relative"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by breed, location, or farmer..."
                  className="w-full pl-12 pr-4 py-4 rounded-2xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/50 shadow-2xl text-lg"
                />
                <motion.button
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-xl font-medium transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Search
                </motion.button>
              </div>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="text-center">
                <div className="text-3xl font-bold">500+</div>
                <div className="text-white/80 text-sm">Verified Sellers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">2,000+</div>
                <div className="text-white/80 text-sm">Cows Available</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">98%</div>
                <div className="text-white/80 text-sm">Satisfaction Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">24/7</div>
                <div className="text-white/80 text-sm">Customer Support</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Filters and Products */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  className="lg:w-1/4 fixed lg:relative inset-0 lg:inset-auto z-40 lg:z-auto"
                  initial={{ x: '-100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '-100%' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                >
                  {/* Mobile Overlay */}
                  <div className="lg:hidden fixed inset-0 bg-black/50" onClick={() => setShowFilters(false)} />

                  <div className="relative lg:relative w-80 lg:w-full max-w-sm lg:max-w-none h-full lg:h-auto bg-white dark:bg-gray-800 p-6 rounded-lg shadow-2xl lg:shadow-lg overflow-y-auto">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">Filters</h3>
                      <button
                        onClick={() => setShowFilters(false)}
                        className="lg:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <X size={20} />
                      </button>
                    </div>

                    {/* Categories */}
                    <div className="mb-8">
                      <h4 className="font-semibold mb-4 text-gray-900 dark:text-white">Categories</h4>
                      <div className="space-y-3">
                        {categories.map((category) => (
                          <motion.button
                            key={category.name}
                            onClick={() => setSelectedCategory(category.name)}
                            className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-300 ${
                              selectedCategory === category.name
                                ? 'bg-green-100 dark:bg-green-900/20 border-2 border-green-500'
                                : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'
                            }`}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <div className="flex items-center">
                              <span className="text-2xl mr-3">{category.icon}</span>
                              <span className="text-gray-700 dark:text-gray-300">{category.name}</span>
                            </div>
                            <span className="text-gray-500 text-sm">({category.count})</span>
                          </motion.button>
                        ))}
                      </div>
                    </div>

                    {/* Price Range */}
                    <div className="mb-8">
                      <h4 className="font-semibold mb-4 text-gray-900 dark:text-white">Price Range</h4>
                      <div className="space-y-4">
                        <div className="px-2">
                          <input
                            type="range"
                            min="0"
                            max="5000"
                            step="100"
                            value={priceRange[1]}
                            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                          />
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600 dark:text-gray-400">${priceRange[0]}</span>
                          <span className="text-sm text-gray-600 dark:text-gray-400">${priceRange[1]}</span>
                        </div>
                      </div>
                    </div>

                    {/* Location */}
                    <div className="mb-8">
                      <h4 className="font-semibold mb-4 text-gray-900 dark:text-white">Location</h4>
                      <select
                        value={selectedLocation}
                        onChange={(e) => setSelectedLocation(e.target.value)}
                        className="input-premium w-full"
                      >
                        {locations.map((location) => (
                          <option key={location} value={location}>{location}</option>
                        ))}
                      </select>
                    </div>

                    {/* Clear Filters */}
                    <motion.button
                      onClick={() => {
                        setSelectedCategory('All Categories')
                        setSelectedLocation('All Locations')
                        setPriceRange([0, 5000])
                        setSearchQuery('')
                      }}
                      className="w-full btn-secondary mb-4"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Clear All Filters
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Products Section */}
            <div className="flex-1">
              {/* Controls */}
              <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
                <div className="flex items-center gap-4">
                  <motion.button
                    onClick={() => setShowFilters(!showFilters)}
                    className="flex items-center gap-2 btn-secondary lg:hidden"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <SlidersHorizontal size={18} />
                    Filters
                  </motion.button>

                  <p className="text-gray-600 dark:text-gray-300">
                    Showing <span className="font-semibold text-green-600">{filteredProducts.length}</span> of {products.length} results
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  {/* View Mode */}
                  <div className="flex bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
                    <motion.button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded-lg transition-all duration-300 ${
                        viewMode === 'grid' ? 'bg-white dark:bg-gray-700 shadow-md' : ''
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Grid size={18} />
                    </motion.button>
                    <motion.button
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded-lg transition-all duration-300 ${
                        viewMode === 'list' ? 'bg-white dark:bg-gray-700 shadow-md' : ''
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <List size={18} />
                    </motion.button>
                  </div>

                  {/* Sort */}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="input-premium"
                  >
                    <option value="featured">Sort by: Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="newest">Newest First</option>
                  </select>
                </div>
              </div>

              {/* Products Grid/List */}
              <motion.div
                layout
                className={viewMode === 'grid'
                  ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
                  : 'space-y-6'
                }
              >
                <AnimatePresence>
                  {filteredProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                      className={viewMode === 'grid'
                        ? 'card-premium overflow-hidden group'
                        : 'card-premium p-6 flex gap-6'
                      }
                    >
                      {/* Product Image */}
                      <div className={`relative ${viewMode === 'grid' ? 'h-48' : 'w-48 h-32'} bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-xl overflow-hidden`}>
                        <Image
                          src={`https://picsum.photos/400/300?random=${product.id}`}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        {product.verified && (
                          <div className="absolute top-3 right-3 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                            <CheckCircle size={12} className="mr-1" />
                            Verified
                          </div>
                        )}
                        <motion.button
                          onClick={() => toggleFavorite(product.id)}
                          className={`absolute top-3 left-3 p-2 rounded-full transition-all duration-300 ${
                            favorites.includes(product.id)
                              ? 'bg-red-500 text-white'
                              : 'bg-white/80 text-gray-600 hover:bg-white'
                          }`}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Heart size={16} className={favorites.includes(product.id) ? 'fill-current' : ''} />
                        </motion.button>
                      </div>

                      {/* Product Info */}
                      <div className={viewMode === 'grid' ? 'p-6' : 'flex-1'}>
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-bold text-xl mb-1 text-gray-900 dark:text-white">{product.name}</h3>
                            <p className="text-gray-600 dark:text-gray-300">{product.breed}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-gradient">${product.price.toLocaleString()}</p>
                          </div>
                        </div>

                        <div className="flex items-center mb-3">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                            ))}
                          </div>
                          <span className="ml-2 text-sm text-gray-600 dark:text-gray-300">({product.rating})</span>
                        </div>

                        <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm mb-4">
                          <MapPin size={14} className="mr-1" />
                          {product.location}
                        </div>

                        {viewMode === 'list' && (
                          <div className="grid grid-cols-3 gap-4 mb-4 text-sm text-gray-600 dark:text-gray-300">
                            <div>
                              <span className="font-medium">Age:</span> {product.age}
                            </div>
                            <div>
                              <span className="font-medium">Weight:</span> {product.weight}
                            </div>
                            <div>
                              <span className="font-medium">Category:</span> {product.category}
                            </div>
                          </div>
                        )}

                        <div className="flex gap-3">
                          <motion.button
                            className="flex-1 btn-primary py-3 flex items-center justify-center"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <ShoppingCart size={18} className="mr-2" />
                            Add to Cart
                          </motion.button>
                          <motion.button
                            className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            View Details
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* No Results */}
              {filteredProducts.length === 0 && (
                <motion.div
                  className="text-center py-16"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">No cattle found</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">Try adjusting your filters or search terms</p>
                  <button
                    onClick={() => {
                      setSelectedCategory('All Categories')
                      setSelectedLocation('All Locations')
                      setPriceRange([0, 5000])
                      setSearchQuery('')
                    }}
                    className="btn-primary"
                  >
                    Clear Filters
                  </button>
                </motion.div>
              )}

              {/* Load More */}
              {filteredProducts.length > 0 && (
                <motion.div
                  className="text-center mt-12"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  <button className="btn-secondary text-lg px-8 py-4">
                    Load More Cattle
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
