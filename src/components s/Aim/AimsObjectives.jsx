import React, { useState, useEffect } from 'react';
import { Target, BookOpen, Users, Lightbulb, Award, Globe, Heart, Star } from 'lucide-react';
import Footer from '../Footer/Footer';
import Header from '../Header/Header';
import CustomCursor from '../customcursor/cursor';

const AimsObjectives = () => {
  const [activeSection, setActiveSection] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const objectives = [
    {
      icon: BookOpen,
      title: "Academic Excellence",
      description: "To provide high-quality education that meets international standards while preserving our cultural values and indigenous knowledge systems.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Users,
      title: "Holistic Development",
      description: "To nurture well-rounded individuals through comprehensive development of intellectual, physical, emotional, and social capabilities.",
      color: "from-emerald-500 to-emerald-600"
    },
    {
      icon: Lightbulb,
      title: "Innovation & Creativity",
      description: "To foster innovative thinking and creativity through practical work, group studies, and interactive learning methodologies.",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Globe,
      title: "Global Citizenship",
      description: "To prepare students as responsible global citizens who can contribute meaningfully to society and the international community.",
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: Award,
      title: "Character Building",
      description: "To instill strong moral values, ethical principles, and leadership qualities that will guide students throughout their lives.",
      color: "from-red-500 to-red-600"
    },
    {
      icon: Heart,
      title: "Inclusive Environment",
      description: "To create a supportive and inclusive learning environment that celebrates diversity and promotes mutual respect.",
      color: "from-pink-500 to-pink-600"
    }
  ];

  const aims = [
    "Create and disseminate indigenous and internationally accepted knowledge in education",
    "Provide a solid educational foundation in the best learning environment",
    "Offer modern recreational facilities according to contemporary demands",
    "Make learning interesting through vigorous practical work and activities",
    "Enhance student intellect through collaborative group studies",
    "Prepare students for future challenges and opportunities"
  ];

  return (
    
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
         {/* CustomCursor */}
            <CustomCursor />
     
      
      {/* Mission Statement */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Purpose</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <blockquote className="text-lg text-gray-700 leading-relaxed italic">
                "The purpose of The Royal City School is to create and disseminate indigenous and internationally accepted knowledge in the field of education. The institute has been established with the mission to provide our generation a solid base, in the best educational environment and recreational facilities according to the demand of present time."
              </blockquote>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-16 h-16 text-blue-600" />
              </div>
              <p className="text-gray-600 font-medium">
                - Bilal Nasir
              </p>
              <p className="text-sm text-gray-500">
                Chairman, The Royal City School
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Aims Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Aims</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            The fundamental goals that drive our educational mission and institutional vision
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aims.map((aim, index) => (
            <div 
              key={index}
              className={`bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200 transform hover:-translate-y-2 ${isVisible ? 'animate-fade-in' : ''}`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {index + 1}
                </div>
                <p className="text-gray-700 leading-relaxed">
                  {aim}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Objectives Section */}
      <div className="bg-gradient-to-br from-gray-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Objectives</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specific, measurable goals that guide our educational practices and student development
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {objectives.map((objective, index) => {
              const IconComponent = objective.icon;
              return (
                <div 
                  key={index}
                  className={`group cursor-pointer transform transition-all duration-500 hover:-translate-y-3 ${activeSection === index ? 'scale-105' : ''}`}
                  onMouseEnter={() => setActiveSection(index)}
                >
                  <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl border border-gray-100 h-full">
                    <div className={`w-16 h-16 bg-gradient-to-r ${objective.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                      {objective.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {objective.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Call to Action */}
    

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default AimsObjectives;