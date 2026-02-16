import React, { useState, useEffect } from 'react';
import { Code, Palette } from 'lucide-react'
import CustomCursor from './customcursor/cursor';

const WebsiteIntro = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [animationPhase, setAnimationPhase] = useState('initial');

  useEffect(() => {
     setTimeout(() => setAnimationPhase('visible'), 100);
    
     setTimeout(() => setAnimationPhase('fadeOut'), 2500);
    
     setTimeout(() => setShowIntro(false), 3000);
  }, []);

  if (!showIntro) {
     return null;
  }

  return (
    <div className="fixed inset-0 bg-white flex items-center justify-center z-[9999]">
         {/* CustomCursor */}
            <CustomCursor />
       
      <div 
        className={`text-center transition-all duration-1000 ease-out ${
          animationPhase === 'initial' 
            ? 'opacity-0 transform translate-y-8' 
            : animationPhase === 'visible'
            ? 'opacity-100 transform translate-y-0'
            : 'opacity-0 transform translate-y-0 scale-95'
        }`}
      >
        <div className="space-y-6">
          {/* Profile Image */}
          <div className={`transition-all duration-1000 delay-200 ${
            animationPhase === 'initial' 
              ? 'opacity-0 transform scale-0' 
              : animationPhase === 'visible'
              ? 'opacity-100 transform scale-100'
              : 'opacity-0 transform scale-95'
          }`}>
            <div className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
               <img src="https://scontent.flhe2-2.fna.fbcdn.net/v/t39.30808-1/419218360_122099811218189486_5750792986921748557_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=109&ccb=1-7&_nc_sid=1d2534&_nc_eui2=AeFkFO4S_fmAGqVloQOYDASEU9i50bDJJkBT2LnRsMkmQJyJa6TW3W61pNJ5qIVzyHEGjXebk5rTTqV6sOFSFvrj&_nc_ohc=bDfskD8Yr0IQ7kNvwG4z0Dg&_nc_oc=Admvb3Vk516umWhpPRa1KLy3HToh0Yn_8FsjkkQKnROldh9jTv8MM3cp2_WTDNiXvKs&_nc_zt=24&_nc_ht=scontent.flhe2-2.fna&_nc_gid=FAMvNFEf2UVmlMNiWc5eIw&oh=00_AfNQcXKzGqMVTTO5Rgc0iOzt3V38bIr7Bp8tcGbQ2eXU9A&oe=68533678"
               className='rounded-full ' alt="" />
             </div>
          </div>
          
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className={`transition-all duration-1000 delay-300 ${
              animationPhase === 'initial' 
                ? 'opacity-0 transform scale-0 rotate-45' 
                : animationPhase === 'visible'
                ? 'opacity-100 transform scale-100 rotate-0'
                : 'opacity-0 transform scale-95'
            }`}>
              <Palette className="w-8 h-8 text-blue-600" />
            </div>
            <div className={`transition-all duration-1000 delay-500 ${
              animationPhase === 'initial' 
                ? 'opacity-0 transform scale-0 rotate-45' 
                : animationPhase === 'visible'
                ? 'opacity-100 transform scale-100 rotate-0'
                : 'opacity-0 transform scale-95'
            }`}>
              <Code className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <p className="text-lg md:text-xl text-gray-600 font-light tracking-wide">
            Designed & Developed by
          </p>
          <h1 className="text-3xl md:text-4xl font-bold">
            <span className="text-blue-600">Ali Haider</span>
          </h1>
        </div>
      </div>
      
      {/* Optional subtle loading indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div 
          className={`w-16 h-1 bg-gray-200 rounded-full overflow-hidden ${
            animationPhase === 'visible' ? 'block' : 'hidden'
          }`}
        >
          <div 
            className="h-full bg-blue-600 rounded-full transition-all duration-3000 ease-linear"
            style={{
              width: animationPhase === 'visible' ? '100%' : '0%'
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default WebsiteIntro;