import React, { useState, useEffect } from 'react';
import { Calendar, Clock, ArrowRight, Search, Filter, BookOpen, Trophy, Users, Star } from 'lucide-react';
import Footer from '../Footer/Footer';
import Header from '../Header/Header';
import CustomCursor from '../customcursor/cursor';

const NewsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const newsData = [
    {
      id: 1,
      title: "Outstanding Academic Achievement in National Mathematics Competition",
      excerpt: "RCS students secured top positions in the National Mathematics Olympiad, bringing pride to our institution with exceptional performance.",
      category: "academics",
      date: "2025-06-12",
      image: "https://rcs.edu.pk/F2.jpg",
      readTime: "3 min read",
      featured: true
    },
    {
      id: 2,
      title: "Annual Sports Gala Concludes with Record-Breaking Performances",
      excerpt: "The three-day sports festival showcased remarkable talent as students achieved new records in various athletic disciplines.",
      category: "sports",
      date: "2025-06-10",
      image: "https://rcs.edu.pk/images/p2.jpg",
      readTime: "4 min read",
      featured: false
    },
    {
      id: 3,
      title: "New Scholarship Program Launched for Deserving Students",
      excerpt: "RCS announces comprehensive scholarship initiative to support academically gifted students from diverse backgrounds.",
      category: "scholarship",
      date: "2025-06-08",
      image: "https://rcs.edu.pk/F5.jpg",
      readTime: "5 min read",
      featured: true
    },
    {
      id: 4,
      title: "Cultural Festival Celebrates Diversity and Artistic Excellence",
      excerpt: "Students from various cultural backgrounds came together to showcase their heritage through music, dance, and art.",
      category: "culture",
      date: "2025-06-05",
      image: "https://rcs.edu.pk/images/WhatsApp%20Image%202019-10-14%20at%205.27.42%20PM.jpeg",
      readTime: "6 min read",
      featured: false
    },
    {
      id: 5,
      title: "Science Fair Showcases Innovative Student Projects",
      excerpt: "Young scientists present groundbreaking research projects, demonstrating exceptional creativity and analytical thinking.",
      category: "academics",
      date: "2025-06-03",
      image: "https://rcs.edu.pk/images/p28.JPG",
      readTime: "4 min read",
      featured: false
    },
    {
      id: 6,
      title: "Inter-School Debate Championship Victory",
      excerpt: "RCS debate team emerges victorious in the regional championship, showcasing exceptional oratory skills.",
      category: "academics",
      date: "2025-06-01",
      image: "https://rcs.edu.pk/images/WhatsApp%20Image%202019-10-12%20at%206.08.05%20PM.jpeg",
      readTime: "3 min read",
      featured: false
    }
    ,
    {
      id:7,
      title: "Redesign Proposal for School Madam’s Office – Elegant, Functional & Welcoming",
      excerpt: "RCS debate team emerges victorious in the regional championship, showcasing exceptional oratory skills.",
      category: "academics",
      date: "2025-06-01",
      image: "https://rcs.edu.pk/images/p30.JPG",
      readTime: "3 min read",
      featured: false
    }
  ];

  const categories = [
    { id: 'all', name: 'All News', icon: BookOpen },
    { id: 'academics', name: 'Academics', icon: BookOpen },
    { id: 'sports', name: 'Sports', icon: Trophy },
    { id: 'culture', name: 'Culture', icon: Users },
    { id: 'scholarship', name: 'Scholarship', icon: Star }
  ];

  const filteredNews = newsData.filter(news => {
    const matchesCategory = selectedCategory === 'all' || news.category === selectedCategory;
    const matchesSearch = news.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         news.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredNews = filteredNews.filter(news => news.featured);
  const regularNews = filteredNews.filter(news => !news.featured);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
         {/* CustomCursor */}
            <CustomCursor />
      {/* Header */}
      <Header/>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Latest News & 
              <span className="block bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                Achievements
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Stay updated with the latest happenings, achievements, and announcements from The Royal City School
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-slate-50 to-transparent"></div>
      </section>

      {/* Search and Filter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-blue-100">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search news articles..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-500" />
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => {
                  const IconComponent = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        selectedCategory === category.id
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                      <span>{category.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured News */}
        {featuredNews.length > 0 && (
          <section className="mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <Star className="w-8 h-8 text-yellow-500 mr-3" />
              Featured Stories
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredNews.map((news) => (
                <article key={news.id} className="group cursor-pointer">
                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                    <div className="relative overflow-hidden">
                      <img
                        src={news.image}
                        alt={news.title}
                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide">
                          Featured
                        </span>
                      </div>
                      <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2">
                        <ArrowRight className="w-5 h-5 text-blue-600 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">
                          {news.category}
                        </span>
                        <span className="text-gray-500 text-sm">{news.readTime}</span>
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                        {news.title}
                      </h4>
                      <p className="text-gray-600 mb-4 leading-relaxed">{news.excerpt}</p>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Calendar className="w-4 h-4 mr-1" />
                        {formatDate(news.date)}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Regular News Grid */}
        {regularNews.length > 0 && (
          <section>
            <h3 className="text-3xl font-bold text-gray-900 mb-8">Recent Updates</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularNews.map((news) => (
                <article key={news.id} className="group cursor-pointer">
                  <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <div className="relative overflow-hidden">
                      <img
                        src={news.image}
                        alt={news.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-blue-600 font-medium text-xs uppercase tracking-wide">
                          {news.category}
                        </span>
                        <span className="text-gray-400 text-xs">{news.readTime}</span>
                      </div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                        {news.title}
                      </h4>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-3">{news.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-gray-500 text-xs">
                          <Calendar className="w-3 h-3 mr-1" />
                          {formatDate(news.date)}
                        </div>
                        <ArrowRight className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* No Results */}
        {filteredNews.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">No articles found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search or filter criteria</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer/>
    </div>
  );
};

export default NewsPage;