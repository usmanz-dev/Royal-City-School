import React from 'react';
import CustomCursor from './components s/customcursor/cursor';

const specialityData = [
  {
    title: "Experienced Teachers",
    description: "Highly qualified and trained teaching staff.",
    image: "https://rcs.edu.pk/images/v1.png",
  },
  {
    title: "Smart Classrooms",
    description: "Modern classrooms with digital facilities.",
    image: "https://rcs.edu.pk/images/v1.png",
  },
  {
    title: "Science Lab",
    description: "Well-equipped lab for practical learning.",
    image: "https://rcs.edu.pk/images/p27.jpg",
  },
  {
    title: "Secure Transport",
    description: "Safe and reliable school transport system.",
    image: "https://rcs.edu.pk/o1.JPG",
  },
];

function SpecialitySection() {
  return (
 <>
 <CustomCursor/>
 </>
  );
}

export default SpecialitySection;
