import './Footer.css'
export default function Footer() {
  return (
    <>
    <footer className='p-5 '>
      <div className="container p-5">
    <div className="row g-5 ">
          <div className="col-lg-4">
         <h2 className="text-center text-white">LOCATION</h2>
         <p className="text-center text-white">2215 John Daniel Drive</p>
         <p className="text-center text-white">Clark, MO 65243</p>
      </div>
      <div className="col-lg-4">
       <h2 className="text-center text-white">AROUND THE WEB</h2>
       <div className=" icons text-center d-flex justify-content-center">
       <div className='me-2'> <i className= "fa-brands fa-facebook  "></i></div>
        <div className='me-2'><i className= "fa-brands fa-twitter  "></i></div>
        <div className='me-2'><i className="fa-brands fa-linkedin-in  "></i></div>
       <div > <i className="fa-solid fa-globe mx-1 icon  "></i></div>
       </div>
      </div>
      <div className="col-lg-4">
       <h2 className="text-center text-white">ABOUT FREELANCER</h2>
       <p className="text-center text-white">Freelance is a free to use, licensed Bootstrap theme created by Route </p>
      </div>
      </div>
    </div>
    </footer>
      <div className="row">
        <div className="col-lg-12 d-flex justify-content-center align-items-center p-2">
        <p className='mt-2'>Copyright © Your Website 2021</p>
      </div>
      </div>
    </>
  )
}
