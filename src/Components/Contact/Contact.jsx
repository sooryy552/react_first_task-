import'./Contact.css'
export default function Contact() {
  return (
    <>
    <div className="contact py-5">
      <div className="container py-5">
         <h2 className="text-uppercase fw-bold text-center fs-1 mt-5">conatct section</h2> 
         <div className='text-center icon position-relative'> <i className='fa-solid fa-star  mb-4'></i> </div>
         <div className="form mt-5 mb-4">
          <input type='text' className='form-control w-50  m-auto mb-4 p-3 ' placeholder='userName' ></input>
          <input type='text' className='form-control w-50  m-auto mb-4  p-3' placeholder='userAge' ></input>
          <input type='mail' className='form-control w-50  m-auto mb-4  p-3' placeholder='userEmail' ></input>
          <input type='password' className='form-control w-50  m-auto mb-4  p-3' placeholder='userPassword' ></input>
          <button type='submit' className='   p-2'>send Message</button>
         </div>
      </div>
    </div>
    </>
  )
}
