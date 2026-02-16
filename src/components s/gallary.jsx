import React, { useState } from 'react';
import { Camera, Users, GraduationCap, Trophy, Calendar, Building, Search, X, ChevronLeft, ChevronRight } from 'lucide-react';
import Footer from './Footer/Footer';
import Header from './Header/Header';
import CustomCursor from './customcursor/cursor';

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearchActive, setIsSearchActive] = useState(false);

   const galleryItems = [
    {
      id: 1,
      title: "Annual Day Celebration 2024",
      category: "events",
      image: "https://rcs.edu.pk/images/WhatsApp%20Image%202019-10-12%20at%206.05.29%20PM.jpeg",
      description: "Students performing traditional dance at our annual cultural event"
    },
    {
      id: 2,
      title: "Result Day Celebration ",
      category: "facilities",
      image: "https://rcs.edu.pk/images/p1.jpg",
      description: "State-of-the-art science laboratory for hands-on learning"
    },
    {
      id: 3,
      title: "Royal City Academy – Shaping Bright Futures",
      category: "academics",
      image: "https://rcs.edu.pk/images/p28.JPG",
      description: "Proud graduates receiving their certificates"
    },
    {
      id: 4,
      title: "Inter-School Sports Meet",
      category: "sports",
      image: "https://rcs.edu.pk/images/p15.JPG",
      description: "Our athletes competing in the annual sports championship"
    },
    {
      id: 5,
      title: "Leadership at the Heart of Education",
      category: "facilities",
      image: "https://rcs.edu.pk/images/p30.JPG",
      description: "Students learning programming and digital skills"
    },
    {
      id: 6,
      title: "Art & Craft Exhibition",
      category: "events",
      image: "https://rcs.edu.pk/images/p26.JPG",
      description: "Creative artwork displayed by our talented students"
    },
    {
      id: 7,
      title: "Library Reading Session",
      category: "academics",
      image: " https://rcs.edu.pk/images/p28.JPG",
      description: "Proud graduates receiving their certificates"
    },
    {
      id: 8,
      title: "Basketball Championship",
      category: "sports",
      image: "https://rcs.edu.pk/images/p16.JPG",
      description: "Our basketball team in action during the championship match"
    },
    {
      id: 9,
      title: "Main Campus Building",
      category: "facilities",
      image: "https://rcs.edu.pk/images/WhatsApp%20Image%202019-10-14%20at%205.27.41%20PM.jpeg",
      description: "Our modern campus infrastructure providing excellent learning environment"
    },
       {
      id: 10,
      title: "Kids Enjoying Their Meal Together",
      category: "facilities",
      image: "https://rcs.edu.pk/images/WhatsApp%20Image%202019-10-12%20at%206.08.01%20PM.jpeg",
      description: "Our modern campus infrastructure providing excellent learning environment"
    },
       {
      id: 11,
      title: "Kids Enjoying Their Meal Together",
      category: "events",
      image: "https://rcs.edu.pk/images/WhatsApp%20Image%202019-10-12%20at%206.05.23%20PM.jpeg",
      description: "Our modern campus infrastructure providing excellent learning environment"
    },
       {
      id: 12,
      title: "Knowledge on the Move – School Trip Highlights",
      category: "events",
      image: "https://rcs.edu.pk/images/WhatsApp%20Image%202019-10-12%20at%206.05.13%20PM.jpeg",
      description: "Our modern campus infrastructure providing excellent learning environment"
    }
    
  ];

  const categories = [
    { id: 'all', name: 'All Photos', icon: Camera, count: galleryItems.length },
    { id: 'academics', name: 'Academics', icon: GraduationCap, count: galleryItems.filter(item => item.category === 'academics').length },
    { id: 'events', name: 'Events', icon: Calendar, count: galleryItems.filter(item => item.category === 'events').length },
    { id: 'sports', name: 'Sports', icon: Trophy, count: galleryItems.filter(item => item.category === 'sports').length },
    { id: 'facilities', name: 'Facilities', icon: Building, count: galleryItems.filter(item => item.category === 'facilities').length }
  ];

  const filteredItems = galleryItems.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSearch = () => {
    setIsSearchActive(true);
    // Optional: Add analytics or logging here
    console.log('Search performed:', searchTerm);
  };

  const handleSearchKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const clearSearch = () => {
    setSearchTerm('');
    setIsSearchActive(false);
  };

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const currentIndex = filteredItems.findIndex(item => item.id === selectedImage.id);
    const nextIndex = (currentIndex + 1) % filteredItems.length;
    setSelectedImage(filteredItems[nextIndex]);
  };

  const prevImage = () => {
    const currentIndex = filteredItems.findIndex(item => item.id === selectedImage.id);
    const prevIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedImage(filteredItems[prevIndex]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
         {/* CustomCursor */}
            <CustomCursor />
      {/* Navbar */}
      <Header/>
      {/* Header Section */}
      <div className="bg-white shadow-lg border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              RCS Gallery
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Discover the vibrant life at Rashid Chand School through our comprehensive photo collection
            </p>
          </div>
          

          {/* Enhanced Search Bar */}
          <div className="relative max-w-md mx-auto mb-8">
            <div className="relative flex items-center">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search photos by title or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={handleSearchKeyPress}
                className="w-full pl-10 pr-24 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm"
              />
              {searchTerm && (
                <button
                  onClick={clearSearch}
                  className="absolute right-16 top-1/2 transform -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 transition-colors duration-200"
                  title="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={handleSearch}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 px-4 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow-md text-sm font-medium"
                title="Search photos"
              >
                Go
              </button>
            </div>
            
            {/* Search Results Info */}
            {(searchTerm || isSearchActive) && (
              <div className="mt-3 text-center">
                <p className="text-sm text-slate-600">
                  {filteredItems.length === 0 ? (
                    <span className="text-red-500">
                      No results found for "{searchTerm}"
                    </span>
                  ) : (
                    <span>
                      Found <span className="font-semibold text-blue-600">{filteredItems.length}</span> 
                      {filteredItems.length === 1 ? ' photo' : ' photos'}
                      {searchTerm && (
                        <span> matching "<span className="font-medium">{searchTerm}</span>"</span>
                      )}
                    </span>
                  )}
                </p>
                {searchTerm && (
                  <button
                    onClick={clearSearch}
                    className="mt-2 text-xs text-blue-600 hover:text-blue-800 underline transition-colors duration-200"
                  >
                    Clear search and show all photos
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                      : 'bg-white text-slate-600 hover:bg-blue-50 hover:text-blue-600 shadow-md hover:shadow-lg'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{category.name}</span>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    selectedCategory === category.id 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-slate-100 text-slate-500'
                  }`}>
                    {category.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {filteredItems.length === 0 ? (
          <div className="text-center py-16">
            <Camera className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-slate-500 mb-2">No photos found</h3>
            <p className="text-slate-400">Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group cursor-pointer bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105"
                onClick={() => openModal(item)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-semibold text-lg mb-1 truncate">
                      {item.title}
                    </h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 text-xs font-medium rounded-full capitalize">
                      {item.category}
                    </span>
                    <Camera className="w-4 h-4 text-slate-400" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-5xl w-full">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 p-2 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-colors duration-200"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation Buttons */}
            {filteredItems.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 p-3 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-colors duration-200"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 p-3 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-colors duration-200"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            {/* Image */}
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
            />

            {/* Image Info */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
              <h3 className="text-white text-2xl font-bold mb-2">
                {selectedImage.title}
              </h3>
              <p className="text-white/90 text-sm">
                {selectedImage.description}
              </p>
            </div>
          </div>
        </div>
      )}
      {/* Footer */}
      <Footer/>
    </div>
  );
};

export default Gallery;