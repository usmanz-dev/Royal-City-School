import React, { useState, useEffect } from "react";
import Footer from "./Footer/Footer";
import Header from "./Header/Header";
import CustomCursor from "./customcursor/cursor";
import AimsObjectives from "./Aim/AimsObjectives";
import {
  Award,
  Users,
  BookOpen,
  Globe,
  Target,
  Heart,
  Lightbulb,
  Shield,
  Star,
  Calendar,
  TrendingUp,
  MapPin,
} from "lucide-react";
export default function AboutUsPage() {
  const [activeSection, setActiveSection] = useState("mission");
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll("[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Excellence",
      description:
        "We strive for the highest standards in education, fostering academic excellence and personal growth in every student.",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Integrity",
      description:
        "We maintain the highest ethical standards, building trust through honesty, transparency, and moral courage.",
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Innovation",
      description:
        "We embrace new ideas, technologies, and teaching methods to prepare students for a rapidly changing world.",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Respect",
      description:
        "We value diversity, promote inclusivity, and treat every member of our community with dignity and respect.",
    },
  ];

  const achievements = [
    {
      number: "40+",
      label: "Years of Excellence",
      icon: <Calendar className="w-6 h-6" />,
    },
    {
      number: "5000+",
      label: "Graduates",
      icon: <Users className="w-6 h-6" />,
    },
    {
      number: "95%",
      label: "Success Rate",
      icon: <TrendingUp className="w-6 h-6" />,
    },
    {
      number: "50+",
      label: "Expert Faculty",
      icon: <Award className="w-6 h-6" />,
    },
  ];

  const leadership = [
    {
      name: "Dr. Muhammad Ahmad",
      position: "Principal & CEO",
      education: "PhD in Education Management",
      experience: "25+ years in educational leadership",
      image:
        "https://scontent.fskt7-1.fna.fbcdn.net/v/t39.30808-6/486640407_1057643456385186_6573042443806673830_n.jpg?stp=c0.225.1365.1365a_dst-jpg_s206x206_tt6&_nc_cat=109&ccb=1-7&_nc_sid=50ad20&_nc_eui2=AeFjJJS1u7aCi1uILnHZljxP115J05cZyhrXXknTlxnKGidsQji5rrnIg_6QxzEFwnuEvpMtT0XdB2w_Nw1gkg93&_nc_ohc=tXHvJWfpnSUQ7kNvwEsOeuW&_nc_oc=AdnJhmOJqdkbvPEWew2hjQgqvWlBIyaApCS4fpgXhsn-9ASTrEKysvsXyUatoOfZVJMiLYD32XC27F-o6dmW_-_4&_nc_zt=23&_nc_ht=scontent.fskt7-1.fna&_nc_gid=cNjlTwUbYxanjDX2fANd2g&oh=00_AfM83qKO5BhQqw_xtV856iVCW5mDMG86hdEciiE7jsWdbg&oe=68582CA3",
    },
    {
      name: "Prof. Sarah Khan",
      position: "Vice Principal",
      education: "Masters in Educational Psychology",
      experience: "20+ years in academic administration",
      image:
        "https://scontent.fskt7-1.fna.fbcdn.net/v/t39.30808-6/486474383_1057641493052049_2963369343492837849_n.jpg?stp=c0.111.688.688a_dst-jpg_s206x206_tt6&_nc_cat=101&ccb=1-7&_nc_sid=50ad20&_nc_eui2=AeFVkw91InPrxb84htyePYX7X_ZUiU5x1r9f9lSJTnHWv1YmTctsmgKpQwpo0P5ZbV2roUxE0ar0yLetoZq9bfAu&_nc_ohc=ZDBocWdwD84Q7kNvwEqthqN&_nc_oc=AdlZn5-xPmc3-4RIJT7Q8l3MxllUyKYpAqS4I2Arsmsoq2NY6fqGbO0WpW4W-p4kuyvitHGsQxqYyg4tutfoCA7S&_nc_zt=23&_nc_ht=scontent.fskt7-1.fna&_nc_gid=uXCPmaKBKAX3ShHwwyJ9zQ&oh=00_AfM8MEJCQCOcEmjzrmpQiaDSTI6FqAlsnZAqlflrYNitig&oe=68584D48",
    },
    {
      name: "Mr. Ali Hassan",
      position: "Academic Director",
      education: "Masters in Computer Science",
      experience: "18+ years in curriculum development",
      image:
        "https://scontent.fskt7-1.fna.fbcdn.net/v/t39.30808-6/486192953_1057652336384298_7521209288649062018_n.jpg?stp=c0.225.1365.1365a_dst-jpg_s206x206_tt6&_nc_cat=103&ccb=1-7&_nc_sid=50ad20&_nc_eui2=AeEg8fjj2XoMZpDOB7BftxDN2YPUG6Ttn0nZg9QbpO2fSZKrtzq2JmqlrNRmLIfQ4ZSjlc9cKyR039K56W5TubP7&_nc_ohc=qAnPIHRiB8QQ7kNvwFKnm1b&_nc_oc=AdmPmi6djo42tgHZTAJP_cAsF2S99BdOs0vEiy7VGJ__0wNJYsN9LbzRVq-2SOAECmEsrCpDmkt257cJGQezWmHs&_nc_zt=23&_nc_ht=scontent.fskt7-1.fna&_nc_gid=c5Y0vJh6-jlWdD22ISLUnA&oh=00_AfMM_KFonXuVmapQnmAoupekb_7mr1d8K124mhmu2rfhUA&oe=68584534",
    },
  ];

  const facilities = [
    "State-of-the-art Science Laboratories",
    "Modern Computer Labs with Latest Technology",
    "Well-equipped Library with Digital Resources",
    "Spacious Classrooms with Smart Boards",
    "Sports Complex and Playground",
    "Cafeteria with Healthy Meal Options",
    "Medical Facility with Qualified Staff",
    "Transportation Services",
  ];

  return (
    <div className="min-h-screen  bg-white ">
      <Header />
      {/* CustomCursor */}
      <CustomCursor />
      {/* Navbar */}
      {/* Hero Section */}
      <section className="relative  p-[100px]  flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900">
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-full bg-gradient-to-t from-black/60 to-transparent flex items-center justify-center">
              <div className="text-center text-white/20 text-6xl font-light"></div>
            </div>
          </div>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-300/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight break-words">
              About{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
                RCS
              </span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Shaping minds, building futures, and creating leaders since 1985.
              Discover our journey of educational excellence and commitment to
              nurturing tomorrow's innovators.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-blue-200 text-sm sm:text-base">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-400" />
                <span>Excellence in Education</span>
              </div>
              <div className="flex items-center space-x-2">
                <Globe className="w-5 h-5 text-green-400" />
                <span>Global Standards</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-purple-400" />
                <span>40+ Years Legacy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section id="story" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div
              className={`space-y-6 ${
                isVisible.story ? "animate-fade-in-up" : "opacity-0"
              }`}
            >
              <h2 className="text-4xl font-bold text-gray-900">Our Story</h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  Founded in 1985, RCS Educational Institute began as a small
                  school with a big dream: to provide quality education that
                  empowers students to excel in an ever-changing world.
                </p>
                <p>
                  Over four decades, we have grown from a modest institution to
                  one of Pakistan's most respected educational establishments,
                  serving thousands of students and contributing to the nation's
                  intellectual and economic development.
                </p>
                <p>
                  Our journey has been marked by continuous innovation,
                  dedicated faculty, and an unwavering commitment to academic
                  excellence. Today, we stand proud as a beacon of educational
                  quality in the region.
                </p>
              </div>
              <div className="hidden lg:flex items-center space-x-4 pt-4">
                <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
                <span className="text-blue-600 font-semibold">Since 1985</span>
              </div>
            </div>

            {/* Image Space for Historical Photos */}
            <div className="relative">
              <div className="relative">
                <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-8 shadow-xl">
                  <div className="aspect-square rounded-xl overflow-hidden">
                    <img
                      src="https://scontent.fskt7-1.fna.fbcdn.net/v/t1.6435-9/116433888_576144349736284_1923249086030130377_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=cc71e4&_nc_eui2=AeFWdG4ZcCjhuVAQW48HT_P15GYsk0YcaXvkZiyTRhxpeyqknTQqTdREBOnNO7vO31VDu742eDEqkAfnkcSnaRFu&_nc_ohc=bx46IKfpYIAQ7kNvwHquYRo&_nc_oc=AdlBOSLMCXh3OstZz-Ak7dy4GAub94ZHhncI2QG5QBoj81g6vifwmLV39SwnObcJdUm6jtTDz1zIjpy10R7dUT02&_nc_zt=23&_nc_ht=scontent.fskt7-1.fna&_nc_gid=bVTJO98pwrvJXnknv_CMhg&oh=00_AfNb5NT77Ff-sVTxs4SNhNQPsfJ8yHOTLzN_5MpVVzhOiA&oe=6879C95A"
                      alt="Historical School"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">1985</div>
                    <div className="text-sm text-gray-600">Established</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Foundation
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide us in shaping tomorrow's leaders
            </p>
          </div>

          {/* Mission, Vision Toggle */}
          <div className="flex justify-center mb-12">
            <div className="bg-gray-100 p-2 rounded-full">
              <button
                onClick={() => setActiveSection("mission")}
                className={`px-8 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeSection === "mission"
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                Our Mission
              </button>
              <button
                onClick={() => setActiveSection("vision")}
                className={`px-8 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeSection === "vision"
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                Our Vision
              </button>
            </div>
          </div>

          {/* Mission/Vision Content */}
          <div className="max-w-4xl mx-auto mb-16">
            {activeSection === "mission" && (
              <div className="text-center space-y-6 animate-fade-in-up">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto">
                  <Target className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900">
                  Our Mission
                </h3>
                <p className="text-xl text-gray-700 leading-relaxed">
                  To provide exceptional educational experiences that inspire
                  students to achieve their highest potential, develop critical
                  thinking skills, and become responsible global citizens who
                  contribute positively to society. We are committed to
                  fostering an environment of academic excellence, moral
                  integrity, and innovative learning.
                </p>
              </div>
            )}

            {activeSection === "vision" && (
              <div className="text-center space-y-6 animate-fade-in-up">
                <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-blue-600 rounded-full flex items-center justify-center mx-auto">
                  <Globe className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900">Our Vision</h3>
                <p className="text-xl text-gray-700 leading-relaxed">
                  To be recognized as a leading educational institution that
                  transforms lives through innovative teaching, character
                  development, and academic excellence. We envision a future
                  where our graduates are equipped with the knowledge, skills,
                  and values needed to excel in a rapidly evolving global
                  landscape.
                </p>
              </div>
            )}
          </div>

          {/* Core Values */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="text-blue-600 mb-4 flex justify-center">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Our Achievements
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Four decades of excellence reflected in numbers
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-md p-8 rounded-2xl text-center hover:bg-white/20 transition-all duration-300"
              >
                <div className="text-white mb-4 flex justify-center">
                  {achievement.icon}
                </div>
                <div className="text-4xl font-bold text-white mb-2">
                  {achievement.number}
                </div>
                <div className="text-blue-100">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section id="leadership" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Leadership Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Meet the visionaries leading RCS towards educational excellence
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {leadership.map((leader, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                {/* Leader Photo */}
                <div className="w-32 h-32 mx-auto mb-6">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover rounded-full border-4 border-blue-100 shadow-md"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {leader.name}
                  </h3>
                  <p className="text-blue-600 font-medium mb-3">
                    {leader.position}
                  </p>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>{leader.education}</p>
                    <p>{leader.experience}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Aim & Objectives */}
      <AimsObjectives />
      {/* Campus & Facilities */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Campus
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A modern learning environment designed for academic excellence
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Campus Images */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-6 shadow-lg">
                <div className="aspect-video bg-white/50 rounded-xl overflow-hidden mb-4">
                  <img
                    src="https://scontent.flhe2-2.fna.fbcdn.net/v/t1.6435-9/48421784_268426303841425_1455216232205647872_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=cc71e4&_nc_eui2=AeG5KXq2IcZhah0TxaVOU2O8cxWeAYN0a5xzFZ4Bg3RrnM-h6eYpk-6n8pvHAZIlo90FIFLRGwTks08wYIeCWt7o&_nc_ohc=3V-Kta_xpksQ7kNvwEU_VHC&_nc_oc=Adk2a5OFM5d6szGRN80AHIeTH9JhCoH97WfxFIG7g6sZ3ubiPw77ydXnIHc7RCzqBDM&_nc_zt=23&_nc_ht=scontent.flhe2-2.fna&_nc_gid=1qeH-ZLUFPPUrVljg2-cQA&oh=00_AfNg_2HD7HpGZlDenYhs01Mk_QeutzCslqysPZDncETzlw&oe=6875EC64"
                    alt="Campus Overview"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Modern Campus
                </h3>
                <p className="text-gray-600 text-sm">
                  State-of-the-art facilities spread across 5 acres
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-xl p-4">
                  <div className="aspect-square bg-white/50 rounded-lg overflow-hidden mb-2">
                    <img
                      src="https://scontent.flhe2-2.fna.fbcdn.net/v/t39.30808-6/502583907_1112544474228417_9122729045049666125_n.jpg?stp=c0.139.540.540a_dst-jpg_s206x206_tt6&_nc_cat=109&ccb=1-7&_nc_sid=50ad20&_nc_eui2=AeGX6mDzNcWHy8qnCyseufnlLaH1g3fyBQwtofWDd_IFDHIdEvNW5LCAmFN9XzY8Tb75Cg4FyoV-a0Beikx0U8-D&_nc_ohc=YgDhgjA7VGAQ7kNvwG6ayB-&_nc_oc=AdkzIxzhgGZQF4AruBEiBCUOQ94wkuymIWmKA_HPvrUKoI_71q85InJW-CBJGec2Yjo&_nc_zt=23&_nc_ht=scontent.flhe2-2.fna&_nc_gid=DhvvCn3rODFl3TqKOaqtdQ&oh=00_AfNnufjbAm_K4-GRZXj9iLZ6YftPc0_IiEfwe2wCt_26Cg&oe=6854792F"
                      alt="Student Life"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs font-medium text-gray-700">
                    Student Life
                  </p>
                </div>
                <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl p-4">
                  <div className="aspect-square bg-white/50 rounded-lg overflow-hidden mb-2">
                    <img
                      src="https://scontent.flhe2-2.fna.fbcdn.net/v/t39.30808-6/494039770_1086098936872971_4555020469952089088_n.jpg?stp=c119.0.723.723a_dst-jpg_s206x206_tt6&_nc_cat=101&ccb=1-7&_nc_sid=50ad20&_nc_eui2=AeH6zfneoLhfhoT0Suo8NEFy764OOeFeydrvrg454V7J2oXJFI0yiOcWI0ft_MHhhfZ7A9es9FqLD15loVwMYQ8b&_nc_ohc=jgEtPL6HDaUQ7kNvwFsXtXH&_nc_oc=AdlTl9B4xqjMR9dyfzxVyIGSoE8SJotl9PHfwmvdYt28pjWGkluMLpssBGDuMMPdJ6M&_nc_zt=23&_nc_ht=scontent.flhe2-2.fna&_nc_gid=-7Qty1WzTKt41CbRPaERBg&oh=00_AfME9h61wCzLJ8KU0F1KuBfwuV8YTKtfODaFh290wI0OGw&oe=68546D55"
                      alt="Smart Classrooms"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs font-medium text-gray-700">
                    Smart Classrooms
                  </p>
                </div>
              </div>
            </div>

            {/* Facilities List */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900">
                World-Class Facilities
              </h3>
              <div className="grid gap-4">
                {facilities.map((facility, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors"
                  >
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700">{facility}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <Footer />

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
