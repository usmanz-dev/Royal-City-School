import React from 'react';
import CustomCursor from './components s/customcursor/cursor';
import { 
  BookOpen, 
  Users, 
  Trophy, 
  GraduationCap,
  Award,
  Star,
  Target,
  Heart
} from 'lucide-react';

const SchoolSpecialities = () => {
  const specialities = [
    {
      icon: <BookOpen className="w-12 h-12" />,
      title: "ACADEMICS",
      subtitle: "Excellence in Learning",
      description: "The Royal City School is renowned for encouraging academic excellence & celebrating high achievement through innovative teaching methodologies and comprehensive curriculum.",
      features: ["Cambridge Curriculum", "STEM Programs", "Language Arts", "Digital Learning"],
      color: "blue",
      gradient: "from-blue-600 to-blue-800"
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "CULTURE",
      subtitle: "Character Building",
      description: "The Royal City School is renowned for encouraging academic excellence & celebrating high achievement while fostering strong moral values and cultural awareness.",
      features: ["Moral Education", "Cultural Events", "Community Service", "Leadership Training"],
      color: "purple",
      gradient: "from-purple-600 to-purple-800"
    },
    {
      icon: <Award className="w-12 h-12" />,
      title: "SCHOLARSHIP",
      subtitle: "Financial Support",
      description: "The Royal City School is renowned for encouraging academic excellence & And Also Provide a Scholarship program to support deserving students in their educational journey.",
      features: ["Merit-Based Awards", "Need-Based Aid", "Academic Recognition", "Achievement Rewards"],
      color: "yellow",
      gradient: "from-yellow-500 to-yellow-600"
    },
    {
      icon: <Trophy className="w-12 h-12" />,
      title: "SPORTS",
      subtitle: "Athletic Excellence",
      description: "Sport is enthusiastically celebrated throughout The Royal City students compete in the Intercollegiate sports and develop physical fitness, teamwork, and discipline.",
      features: ["Football & Cricket", "Basketball Court", "Athletics Track", "Swimming Pool"],
      color: "green",
      gradient: "from-green-600 to-green-800"
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      blue: {
        bg: "bg-blue-50",
        text: "text-blue-600",
        border: "border-blue-200",
        hover: "hover:bg-blue-100",
        accent: "bg-blue-100 text-blue-800"
      },
      purple: {
        bg: "bg-purple-50",
        text: "text-purple-600",
        border: "border-purple-200",
        hover: "hover:bg-purple-100",
        accent: "bg-purple-100 text-purple-800"
      },
      yellow: {
        bg: "bg-yellow-50",
        text: "text-yellow-600",
        border: "border-yellow-200",
        hover: "hover:bg-yellow-100",
        accent: "bg-yellow-100 text-yellow-800"
      },
      green: {
        bg: "bg-green-50",
        text: "text-green-600",
        border: "border-green-200",
        hover: "hover:bg-green-100",
        accent: "bg-green-100 text-green-800"
      }
    };
    return colorMap[color];
  };

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <CustomCursor/>

        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl mb-6">
            <Star className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            School <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Specialities</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover what makes Royal City School exceptional in nurturing young minds and building future leaders
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full mx-auto mt-8"></div>
        </div>

        {/* Specialities Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {specialities.map((speciality, index) => {
            const colors = getColorClasses(speciality.color);
            return (
              <div 
                key={index} 
                className={`group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border-2 ${colors.border} hover:border-opacity-60`}
              >
                {/* Card Header */}
                <div className={`${colors.bg} p-8 relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                    <div className={`w-full h-full bg-gradient-to-br ${speciality.gradient} rounded-full transform translate-x-8 -translate-y-8`}></div>
                  </div>
                  <div className="relative z-10">
                    <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${speciality.gradient} rounded-2xl mb-6 shadow-lg`}>
                      <div className="text-white">{speciality.icon}</div>
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">{speciality.title}</h3>
                    <p className={`text-lg font-semibold ${colors.text} mb-4`}>{speciality.subtitle}</p>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-8">
                  <p className="text-gray-700 leading-relaxed mb-8 text-lg">
                    {speciality.description}
                  </p>
                  
                  {/* Features List */}
                  <div className="space-y-3">
                    <h4 className="text-lg font-bold text-gray-900 mb-4">Key Features:</h4>
                    {speciality.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <div className={`w-2 h-2 bg-gradient-to-r ${speciality.gradient} rounded-full`}></div>
                        <span className="text-gray-700 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Action Button */}
                  <div className="mt-8">
                    <button className={`w-full ${colors.bg} ${colors.text} py-4 px-6 rounded-xl font-semibold ${colors.hover} transition-all border-2 ${colors.border} group-hover:shadow-md`}>
                      Learn More About {speciality.title}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Stats Section */}
        <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-purple-900 rounded-3xl p-12 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-20"></div>
          <div className="relative z-10">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold mb-4">Why Choose Our Specialities?</h3>
              <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                Our comprehensive approach ensures every student receives the best education and opportunities for growth
              </p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-400 mb-2">500+</div>
                <div className="text-blue-100 font-medium">Students Excelling</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-400 mb-2">25+</div>
                <div className="text-blue-100 font-medium">Years of Excellence</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-400 mb-2">50+</div>
                <div className="text-blue-100 font-medium">Expert Teachers</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-400 mb-2">100%</div>
                <div className="text-blue-100 font-medium">Success Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            Ready to Experience Excellence?
          </h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:border-2 hover:border-blue-600 text-white px-8 py-4 rounded-full font-semibold   overflow-hidden shadow-md transition duration-500 ease-in-out hover:scale-105 hover:border-transparent hover:shadow-lg active:scale-95 before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r hover:text-blue-700 before:from-white before:to-white before:transition-all before:duration-500 before:ease-in-out before:z-[-1] before:rounded-full hover:before:left-0">
              Apply for Admission
            </button>
            <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-full font-semibold text-lg  overflow-hidden shadow-md transition duration-500 ease-in-out hover:scale-105 hover:border-transparent hover:shadow-lg active:scale-95 before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r before:from-blue-700 before:to-blue-700 hover:text-white before:transition-all before:duration-500 before:ease-in-out before:z-[-1] before:rounded-full hover:before:left-0">
              Schedule a Visit
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SchoolSpecialities;