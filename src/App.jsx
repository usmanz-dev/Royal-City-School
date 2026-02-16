import { useState, useEffect } from "react";
import "./App.css";
import SchoolSpecialities from "./SchoolSpecialities.jsx";
import SpecialitySection from "./specialityData.jsx";
import Footer from "./components s/Footer/Footer.jsx";
import Header from "./components s/Header/Header.jsx";
import CustomCursor from "./components s/customcursor/cursor.jsx";
import {
  Menu,
  X,
  BookOpen,
  Users,
  Trophy,
  GraduationCap,
  Star,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Play,
} from "lucide-react";

const RCSWebsite = () => {
   const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Sarah Ahmed",
      role: "Parent",
      text: "RCS has provided my daughter with excellent education and character development. The teachers are dedicated and caring.",
      rating: 5,
    },
    {
      name: "Muhammad Hassan",
      role: "Alumni",
      text: "The foundation I received at Royal City School helped me excel in my university studies. Forever grateful!",
      rating: 5,
    },
    {
      name: "Fatima Khan",
      role: "Current Student",
      text: "I love the modern facilities and the way teachers make learning fun and engaging. RCS is the best!",
      rating: 5,
    },
  ];

  const programs = [
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Primary Education",
      description:
        "Foundation years focusing on core subjects and character building for young learners.",
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: "Secondary School",
      description:
        "Comprehensive curriculum preparing students for higher education and future careers.",
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: "Extracurricular",
      description:
        "Sports, arts, and cultural activities to develop well-rounded personalities.",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Scholarships",
      description:
        "Merit-based financial assistance for deserving students to pursue quality education.",
    },
  ];

  const newsEvents = [
    {
      date: "June 10, 2025",
      title: "Annual Sports Day Celebration",
      description:
        "Join us for our exciting sports day featuring various competitions and activities.",
      image:
        "https://rcs.edu.pk/images/WhatsApp%20Image%202019-10-12%20at%206.05.13%20PM.jpeg",
    },
    {
      date: "June 15, 2025",
      title: "Science Fair 2025",
      description:
        "Students showcase innovative projects and scientific discoveries.",
      image: "https://rcs.edu.pk/images/p12.jpg",
    },
    {
      date: "June 20, 2025",
      title: "Parent-Teacher Conference",
      description:
        "Important discussion about student progress and development.",
      image:
        "https://rcs.edu.pk/images/WhatsApp%20Image%202019-10-12%20at%206.05.28%20PM.jpeg",
    },
  ];

  const [selectedImage, setSelectedImage] = useState(null); // Add this line inside your component
  const galleryImages = [
    "https://rcs.edu.pk/images/p12.jpg",
    "https://rcs.edu.pk/images/p17.jpg",
    "https://rcs.edu.pk/images/p27.jpg",
    "https://rcs.edu.pk/F4.jpg",
    "https://rcs.edu.pk/F5.jpg",
    "https://rcs.edu.pk/F2.jpg",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <CustomCursor />

      {/* Sticky Navbar */}
      <Header />

      {/* Hero Section */}
      <section
        id="home"
        className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white overflow-hidden  animate-gradient-bg bg-animated-flash"
      >
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Excellence in
                <span className="text-yellow-400"> Education</span>
              </h1>
              <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed">
                Nurturing young minds with quality education, character
                development, and academic excellence since our establishment.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="relative py-4 px-10 border-2 border-white text-white text-lg font-semibold rounded-full overflow-hidden shadow-md transition duration-500 ease-in-out hover:scale-105 hover:border-transparent hover:text-white hover:shadow-lg active:scale-95 before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r before:from-yellow-400 before:to-yellow-500 before:transition-all before:duration-500 before:ease-in-out before:z-[-1] before:rounded-full hover:before:left-0">
                  Apply for Admission
                </button>

                <button className="relative py-4 px-10 border-2 border-white text-white hover:text-gray-950 text-lg font-semibold rounded-full overflow-hidden shadow-md transition duration-500 ease-in-out hover:scale-105 hover:border-transparent hover:shadow-lg active:scale-95 before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-white before:transition-all before:duration-500 before:ease-in-out before:z-[-1] before:rounded-full hover:before:left-0">
                  Take Virtual Tour
                </button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://rcs.edu.pk/F1.jpg"
                alt="Students at Royal City School"
                className="rounded-2xl shadow-2xl cursor-pointer"
               />
              <div className="absolute -bottom-6 -left-6 bg-white text-gray-900 p-6 rounded-xl shadow-xl">
                <div className="text-3xl font-bold text-blue-600">500+</div>
                <div className="text-sm font-medium">Happy Students</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  About Royal City School
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full"></div>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                Royal City School is renowned for encouraging academic
                excellence and celebrating high achievement. We are committed to
                providing quality education that prepares students for future
                success while building strong character and values.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    25+
                  </div>
                  <div className="text-gray-700 font-medium">
                    Years of Excellence
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    50+
                  </div>
                  <div className="text-gray-700 font-medium">
                    Dedicated Teachers
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium">
                  Academic Excellence
                </span>
                <span className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full font-medium">
                  Character Building
                </span>
                <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-medium">
                  Sports & Culture
                </span>
              </div>
            </div>
            <div className="relative">
              <iframe
                title="YouTube video player"
                src="https://www.youtube.com/embed/oA8ZH8Y9bkw?controls=1"
                className="rounded-2xl shadow-2xl w-full h-[400px]"
                allow="encrypted-media"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Programs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive educational programs designed to nurture academic
              excellence and personal growth
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {programs.map((program, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 border border-gray-100"
              >
                <div className="text-blue-600 mb-6">{program.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {program.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {program.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Campus Gallery
            </h2>
            <p className="text-xl text-gray-600">
              Take a glimpse into our vibrant school life
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                onClick={() => setSelectedImage(image)}
                className="relative group overflow-hidden rounded-2xl shadow-lg cursor-pointer"
              >
                <img
                  src={image}
                  alt={`Gallery image ${index + 1}`}
                  className="w-full h-64 object-cover transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-blue-900 bg-opacity-0 group-hover:bg-opacity-80 transition-all flex items-center justify-center">
                  <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Play className="w-6 h-6" />
                      </div>
                      <p className="font-medium">View Image</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Popup Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="relative max-w-3xl w-full p-4">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white bg-black bg-opacity-50 rounded-full p-2"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={selectedImage}
              alt="Popup"
              className="rounded-lg w-full max-h-[80vh] object-contain"
            />
          </div>
        </div>
      )}
      <div
        id="management"
        className="py-20 bg-gradient-to-br from-gray-50 to-gray-100"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Management
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet our dedicated leadership team committed to educational
              excellence
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full mx-auto mt-6"></div>
          </div>

          <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-10">
            {[
              {
                img: "https://rcs.edu.pk/CEO.jpg",
                name: "Mr. Muhammad Sajid",
                title: "Principal",
                border: "border-blue-600",
                text: "text-blue-600",
                degree: "M.Ed",
                exp: "16+ Years",
                icon: <GraduationCap className="w-4 h-4 text-gray-900" />,
                tagColor: "blue",
              },
              {
                img: "https://rcs.edu.pk/images/managind%20director.jpg",
                name: "Dr. Ahmad Hassan",
                title: "Academic Director",
                border: "border-green-600",
                text: "text-green-600",
                degree: "Ph.D",
                exp: "20+ Years",
                icon: <BookOpen className="w-4 h-4 text-gray-900" />,
                tagColor: "green",
              },
            ].map((person, index) => (
              <div
                key={index}
                className="group cursor-pointer relative bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <img
                  src={person.img}
                  alt={person.title}
                  className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-white px-6 py-6 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="relative mb-4">
                    <div
                      className={`w-24 h-24 mx-auto rounded-full object-cover border-4 ${person.border} overflow-hidden`}
                    >
                      <img
                        src={person.img}
                        alt={person.title}
                        className="w-full h-full object-cover rounded-full"
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                      {person.icon}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">
                    {person.name}
                  </h3>
                  <p className={`${person.text} font-semibold mb-3`}>
                    {person.title}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {person.title === "Principal"
                      ? "Leading our institution with 20+ years of educational experience and commitment to academic excellence."
                      : "Overseeing academic standards and educational innovation to ensure quality learning outcomes."}
                  </p>
                  <div className="pt-4 mt-4 border-t border-gray-200 flex justify-center gap-3 text-sm">
                    <span
                      className={`bg-${person.tagColor}-100 text-${person.tagColor}-800 px-3 py-1 rounded-full font-medium`}
                    >
                      {person.degree}
                    </span>
                    <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full font-medium">
                      {person.exp}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* News & Events */}
      <section id="news" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              News & Events
            </h2>
            <p className="text-xl text-gray-600">
              Stay updated with our latest activities and announcements
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsEvents.map((event, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all overflow-hidden"
              >
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center text-blue-600 text-sm font-medium mb-3">
                    <Calendar className="w-4 h-4 mr-2" />
                    {event.date}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* choolSpecialities */}

      <SchoolSpecialities />
      <SpecialitySection />

      {/* choolSpecialities End  */}
      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What People Say</h2>
            <p className="text-xl text-blue-100">
              Hear from our community members
            </p>
          </div>

          <div className="relative">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map(
                  (_, i) => (
                    <Star
                      key={i}
                      className="w-6 h-6 text-yellow-400 fill-current"
                    />
                  )
                )}
              </div>
              <p className="text-2xl font-light leading-relaxed mb-8 italic">
                "{testimonials[currentTestimonial].text}"
              </p>
              <div>
                <h4 className="text-xl font-bold">
                  {testimonials[currentTestimonial].name}
                </h4>
                <p className="text-blue-200">
                  {testimonials[currentTestimonial].role}
                </p>
              </div>
            </div>

            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-3 transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-3 transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentTestimonial
                    ? "bg-yellow-400"
                    : "bg-white bg-opacity-30"
                }`}
              />
            ))}
          </div>
        </div>
      </section>
      <div className="spical"></div>
      {/* Campus Tour Video */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Virtual Campus Tour
            </h2>
            <p className="text-xl text-gray-600">
              Experience our beautiful campus from anywhere
            </p>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/6_OgohduABc"
              title="Royal City School Campus Tour"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default RCSWebsite;
