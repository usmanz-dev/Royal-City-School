      {/* <RCSAdmissionPage/> */}

import React, { useState, useEffect } from 'react';
import { ChevronDown, BookOpen, Users, Award, Globe, Phone, Mail, MapPin, Calendar, Clock, CheckCircle, ArrowRight, GraduationCap, Star } from 'lucide-react';
import Footer from './Footer/Footer';
import Header from './Header/Header';
import CustomCursor from "./customcursor/cursor";

export default function RCSAdmissionPage() {
  const [activeTab, setActiveTab] = useState('undergraduate');
  const [isVisible, setIsVisible] = useState({});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: '',
    message: ''
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[id]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Application submitted successfully! We will contact you soon.');
    setFormData({ name: '', email: '', phone: '', program: '', message: '' });
  };

 const programs = {
  undergraduate: [
    { name: 'Playgroup / Nursery', age: 'Age 3–4' },
    { name: 'Kindergarten (KG)', age: 'Age 4–5' },
    { name: 'Primary (Class 1–5)' , age: 'Age 5–8'},  
    { name: 'Middle (Class 6–8)' , age: 'Age 8–10'}
  ],
  graduate: [],
  diploma: []
};



  const features = [
    { icon: <BookOpen className="w-8 h-8" />, title: "World-Class Education", desc: "Internationally recognized curriculum and faculty" },
    { icon: <Users className="w-8 h-8" />, title: "Expert Faculty", desc: "PhD qualified professors with industry experience" },
    { icon: <Award className="w-8 h-8" />, title: "Accredited Programs", desc: "All programs are HEC recognized and accredited" },
    { icon: <Globe className="w-8 h-8" />, title: "Global Opportunities", desc: "Exchange programs and international partnerships" }
  ];

  const admissionSteps = [
    { step: "1", title: "Application Form", desc: "Submit your completed application online" },
    { step: "2", title: "Document Review", desc: "Our team reviews your academic credentials" },
    { step: "3", title: "Entrance Test", desc: "Take our standardized entrance examination" },
    { step: "4", title: "Interview", desc: "Personal interview with our admission committee" },
    { step: "5", title: "Enrollment", desc: "Complete your enrollment and begin classes" }
  ];

  return (
    <div className="min-h-screen bg-white">
   {/* CustomCursor */}
      <CustomCursor />
      {/* Navbar */}
      <Header/>
     

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose RCS?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience excellence in education with our comprehensive approach to learning
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                  isVisible.features ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="text-blue-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
     <section className="programs p-10 bg-white">
  <div className="text-center mb-16">
    <h2 className="text-4xl font-bold text-gray-900 mb-4">Early Childhood Education</h2>
    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
      Fun & engaging learning programs specially designed for young children
    </p>
  </div>

  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
    {programs[activeTab].map((program, index) => (
      <div
        key={index}
        className="bg-gradient-to-br from-gray-50 to-blue-50 p-6 rounded-2xl border border-blue-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
      >
        <div className="flex items-start justify-between mb-4">
          <BookOpen className="w-8 h-8 text-blue-600" />
          <span className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full">For Kids</span>
        </div>
        <h3 className="text-lg font-extrabold text-gray-800 mb-2">{program.name}</h3>
        <div className="space-y-1 text-sm text-gray-600">
          {program.age && (
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-2 text-blue-500" />
              <span>{program.age}</span>
            </div>
          )}
        </div>
      </div>
    ))}
  </div>
  </section>
      {/* Admission Process */}
      <section id="admission" className="py-20 bg-gray-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold text-gray-900 mb-4">Enrollment Procedure</h2>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto">
        Follow these simple steps to get your child enrolled at our school
      </p>
    </div>

    <div className="relative">
      <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-300 transform -translate-y-1/2 hidden lg:block"></div>
      <div className="grid lg:grid-cols-5 gap-8">
        {admissionSteps.map((step, index) => (
          <div key={index} className="text-center relative">
            <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 relative z-10 shadow-lg">
              {step.step}
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
            <p className="text-gray-600 text-sm">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>

    {/* Admission Requirements */}
    <div className="mt-16 bg-white p-8 rounded-2xl shadow-lg">
      <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Enrollment Requirements</h3>
      <div className="grid lg:grid-cols-2 gap-8">
        {/* General Requirements */}
        <div className="space-y-4">
          <h4 className="text-xl font-semibold text-blue-600 mb-4 flex items-center">
            <CheckCircle className="w-6 h-6 mr-2" />
            General Guidelines
          </h4>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-gray-700">Complete the student enrollment form with accurate details.</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-gray-700">Submit required documents and wait for review and confirmation.</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-gray-700">Admission decisions will be based on seat availability and age criteria.</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-gray-700">Once approved, submit the fee voucher to confirm admission.</p>
            </div>
          </div>
        </div>

        {/* Required Documents */}
        <div className="space-y-4">
          <h4 className="text-xl font-semibold text-green-600 mb-4 flex items-center">
            <CheckCircle className="w-6 h-6 mr-2" />
            Required Documents
          </h4>
          <p className="text-gray-600 mb-4">Attach clear and attested copies of the following documents:</p>
          <div className="space-y-3">
            <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-gray-800 font-medium">Three Passport Size Photos</p>
                <p className="text-sm text-gray-600">Recent, colored photographs of the student</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-gray-800 font-medium">Birth Certificate</p>
                <p className="text-sm text-gray-600">Issued and attested by NADRA or local union council</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-gray-800 font-medium">Father/Guardian CNIC</p>
                <p className="text-sm text-gray-600">Copy of National ID card (attested)</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Important Note */}
      <div className="mt-8 p-6 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg">
        <div className="flex items-start">
          <div className="flex-shrink-0 ">
            <svg className="w-6 h-6 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h4 className="text-lg font-medium text-yellow-800">Important Notice</h4>
            <p className="text-yellow-700 mt-1">
              Please double-check all submitted information and documents. Incomplete or incorrect applications will be rejected.
              Make sure the student meets the required age for the respective class.
            </p>
          </div>
        </div>
      </div>
    </div>

    {/* Important Dates */}
    <div className="mt-16 bg-white p-8 rounded-2xl shadow-lg">
      <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Key Dates</h3>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="text-center p-4 bg-blue-50 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
          <h4 className="font-semibold text-gray-900">Form Submission Deadline</h4>
          <p className="text-blue-600 font-medium">July 31, 2025</p>
        </div>
        <div className="text-center p-4 bg-green-50 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <Calendar className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <h4 className="font-semibold text-gray-900">Orientation Day</h4>
          <p className="text-green-600 font-medium">August 15, 2025</p>
        </div>
        <div className="text-center p-4 bg-purple-50 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <Calendar className="w-8 h-8 text-purple-600 mx-auto mb-2" />
          <h4 className="font-semibold text-gray-900">Classes Begin</h4>
          <p className="text-purple-600 font-medium">September 1, 2025</p>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Application Form */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Apply Now</h2>
            <p className="text-xl text-blue-100">Take the first step towards your bright future</p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="+92 300 1234567"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Program</label>
                  <select
                    name="program"
                    value={formData.program}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  >
                    <option value="">Select a program</option>
                    <option value="computer-science">Computer Science</option>
                    <option value="business">Business Administration</option>
                    <option value="engineering">Engineering</option>
                    <option value="medicine">Medicine</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message (Optional)</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Tell us about your academic background and goals..."
                ></textarea>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-lg text-lg font-semibold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Submit Application</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Get in Touch</h2>
            <p className="text-xl text-gray-600">Have questions? We're here to help you every step of the way</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <Phone className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Phone</h3>
              <p className="text-gray-600">+92 55 1234567</p>
              <p className="text-gray-600">+92 300 1234567</p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-2xl text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <Mail className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Email</h3>
              <p className="text-gray-600">admissions@rcs.edu.pk</p>
              <p className="text-gray-600">info@rcs.edu.pk</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <MapPin className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Address</h3>
              <p className="text-gray-600">RCS Educational Institute</p>
              <p className="text-gray-600">Gujranwala, Punjab, Pakistan</p>
            </div>
          </div>
        </div>
      </section>

       <Footer/>

      <style jsx>{`
        @keyframes fade-in-up {
        
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
}