import React from 'react'
import '../CSS/Slide.css'
import Img14 from '../assets/14.jpeg'
import Img15 from '../assets/15.jpeg'
import Img16 from '../assets/16.jpeg'


// export default function Slider() {
//   const images = [
//     "/img1.jpg",
//     "/img2.jpg",
//     "/img3.jpg"
//   ];

//     const [index, setIndex] = useState(0);


//       // Auto slide
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setIndex((prev) => (prev + 1) % images.length);
//     }, 3000);

//     return () => clearInterval(interval);
//   }, []);


// function Slide() {
//   return (
//     <div className="slider">
//       <img src={images[index]} alt="slide" />

//       <button onClick={() => setIndex(index - 1 < 0 ? images.length - 1 : index - 1)}>
//         Prev
//       </button>

//       <button onClick={() => setIndex((index + 1) % images.length)}>
//         Next
//       </button>
//     </div>
//   )
// }

// export default Slide



















import { useState, useEffect } from "react";

export default function Slide() {
  const images = [
    "/src/assets/14.jpeg",
    "/src/assets/15.jpeg",
    "/src/assets/16.jpeg"
  ];

  const [index, setIndex] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="slider">
      <img src={images[index]} alt="slide" />

      <button onClick={() => setIndex(index - 1 < 0 ? images.length - 1 : index - 1)}>
        Prev
      </button>

      <button onClick={() => setIndex((index + 1) % images.length)}>
        Next
      </button>
    </div>
  );
}
