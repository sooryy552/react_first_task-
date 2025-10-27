import { useState } from "react";
import "./Portfolio.css";

export default function Portfolio() {
  const images = [
    "src/assets/image/image1.png",
    "src/assets/image/image2.png",
    "src/assets/image/image3.png",
    "src/assets/image/image1.png",
    "src/assets/image/image2.png",
    "src/assets/image/image3.png",
  ];

  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <>
      {selectedImg && (
        <div
          className="light bg-dark bg-opacity-50 d-flex z-3 justify-content-center align-items-center position-fixed top-0 start-0 end-0 bottom-0"
          onClick={() => setSelectedImg(null)}
        >
          <img src={selectedImg} className="w-50 rounded shadow " onClick={(e) => e.stopPropagation()} alt="" />
        </div>
      )}
      <div className="portfolio py-5 mt-4 text-center">
        <h2 className="text-uppercase fw-bold text-center fs-1 mt-5 ">portfolio component</h2>
        <div className='text-center icon position-relative  m-auto'> <i className='fa-solid fa-star  mb-4'></i> </div> 
        <div className="container">
          <div className="row gy-5 gx-5">
            {images.map((img, i) => (
              <div key={i} className="col-lg-4">
                <div className='pro bg-black position-relative ' onClick={()=>{setSelectedImg(img)}}>
                     <img src={img}  className='w-100 h-100' alt="" />
                 <div className="layout  w-100 d-flex justify-content-center align-items-center text-center" >
                     <i className='text-white fa-solid fa-plus fa-6x'></i>
                  </div>
             </div> 
        </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
