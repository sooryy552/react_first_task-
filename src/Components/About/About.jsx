import'./About.css'
export default function About() {
  return <>
      <div className="about d-flex mt-5 justify-content-center align-items-center py-5">
        <div className="container  mt-5 py-5">
          <div className="contact py-5 ">
          <h2 className='text-uppercase text-center text-white fw-bold fs-1'>about component</h2>
          <div className='text-center  icon position-relative'> <i className='fa-solid fa-star te text-white mb-4'></i> </div>
           <div className="row">
             <div className="col-lg-6">
              <p className='w-lg-110 text-white'>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization. </p>
              </div>    
             <div className="col-lg-6">
             <p className='w-lg-110 text-white'>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization. </p> 
              </div>   
            </div>  
          </div>
        </div>
      </div>
    </>
  
}