import { useState, Suspense } from 'react';
import './App.css';
import logo from './assets/CS Ticket System Logo Design.png'
import bgImage1 from './assets/vector1.png'

import TicketCard from './Components/TicketCard/TicketCard'
import Status from './Components/Status/Status'

const ticketPromise = fetch('./ticker.json').then(res => res.json());

function App() {
  const [incount, setInCount] = useState([]);

  return (
    <>

      {/* navbar */}
      <div className="border-b border-zinc-200 navbar bg-base-100 pl-0 sm:pl-20 pr-2 sm:pr-20 pt-0 pb-0">
        <div className="flex-1">
          <a>
            <img className='w-25 text-[1rem] sm:text-[1.3rem] font-semibold' src={logo} alt='logo-photo' />
          </a>
        </div>
        <div className="flex items-center space-x-7 text-zinc-600">
          <div className='hidden sm:block space-x-10'>
            <a href="">Home</a>
            <a href="">FAQ</a>
            <a href="">Changelog</a>
            <a href="">Blog</a>
            <a href="">Download</a>
            <a href="">Contact</a>
          </div>
          <div class="dropdown block sm:hidden mr-[0rem]">
            <div tabindex="0" role="button" class="btn btn-ghost btn-circle">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M4 6h16M4 12h16M4 18h7" />
              </svg>
            </div>
            <ul tabindex="0" class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-30 p-1 shadow">
              <li><a href="home.html">Home</a></li>
              <li><a href="faq.html">FAQ</a></li>
              <li><a href="changelog.html">Changelog</a></li>
              <li><a href="blog.html">Blog</a></li>
              <li><a href="download.html">Download</a></li>
              <li><a href="contact.html">Contact</a></li>
              {/* <li><button className='border text-white bg-gradient-to-r from-[#632EE3] from-[0%] to-[#9F62F2] to-[100%] font-semibold p-2 pl-2 sm:pl-5 pr-2 sm:pr-5 rounded-md'>+ New Ticket</button></li> */}
            </ul>
          </div>
          <button className='border text-[0.9rem] sm:text-[1rem] text-white bg-gradient-to-r from-[#632EE3] from-[0%] to-[#9F62F2] to-[100%] font-semibold p-1 sm:p-2 pl-1 sm:pl-5 pr-1 sm:pr-5 rounded-md'>+ New Ticket</button>
        </div>
      </div>

      {/* navbar down */}
      <div className='pt-0 sm:pt-13 pb-5 sm:pb-13 flex flex-col sm:flex-row sm:justify-between pl-2.5 sm:pl-20 pr-2.5 sm:pr-20 gap-10'>

        <div className='flex w-[100%] sm:w-[50%] bg-gradient-to-r from-[#632EE3] from-[0%] to-[#9F62F2] to-[100%] bg-cover bg-center h-30 sm:h-50 rounded-[0.8rem]'>
          <img className='w-[30%] sm:w-[40%]' src={bgImage1} alt="" />
          <div className='w-[40%] sm:w-[20%] flex flex-col justify-center text-center text-white'>
            <p className='text-[1rem] sm:text-[1.3rem]'>In-Progress</p>
            <h2 id='inprogress' className='text-[1.5rem] sm:text-[3rem] font-semibold'>0</h2>
          </div>
          <img className='w-[30%] sm:w-[40%] transform scale-x-[-1]' src={bgImage1} alt="" />
        </div>

        <div className='flex w-[100%] sm:w-[50%] bg-gradient-to-r from-[#54CF68] from-[0%] to-[#00827A] to-[100%] bg-cover bg-center h-30 sm:h-50 rounded-[0.8rem]'>
          <img className='w-[30%] sm:w-[40%]' src={bgImage1} alt="" />
          <div className="w-[40%] sm:w-[20%] flex flex-col justify-center text-center text-white">
            <p className='text-[1rem] sm:text-[1.3rem]'>Resolved</p>
            <h2 id='resolved' className='text-[1.5rem] sm:text-[3rem] font-semibold'>0</h2>
          </div>
          <img className='w-[30%] sm:w-[40%] transform scale-x-[-1]' src={bgImage1} alt="" />
        </div>

      </div>

      {/* for ticket card */}
      <div className='flex flex-col sm:flex-row space-y-5 sm:space-x-5 pl-2.5 sm:pl-20 pr-2.5 sm:pr-20 pb-5 sm:pb-10'>
        <Suspense fallback={<h3>Tickets are loading...</h3>}>
          <TicketCard incount={incount} setInCount={setInCount} ticketPromise={ticketPromise}></TicketCard>
        </Suspense>
        <Status></Status>
      </div>

      {/* footer section */}
      <footer className="footer bg-neutral text-neutral-content p-10 sm:flex sm:justify-between">
        <nav className='sm:w-80'>
          <h6 className="text-[1.5rem] font-semibold mb-2.5">CS — Ticket System</h6>
          <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
        </nav>
        <nav>
          <h6 className="text-[1.2rem] font-semibold mb-2">Company</h6>
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Our Mission</a>
          <a className="link link-hover">Contact Saled</a>
        </nav>
        <nav>
          <h6 className="text-[1.2rem] font-semibold mb-2">Services</h6>
          <a className="link link-hover">Products & Services</a>
          <a className="link link-hover">Customer Stories</a>
          <a className="link link-hover">Download Apps</a>
        </nav>
        <nav>
          <h6 className="text-[1.2rem] font-semibold mb-2">Information</h6>
          <a className="link link-hover">Privacy policy</a>
          <a className="link link-hover">Terms & Condition</a>
          <a className="link link-hover">Join Us</a>
        </nav>
        <nav>
          <h6 className="text-[1.2rem] font-semibold mb-2">Social Links</h6>
          <a className="link link-hover"><span><i class="text-[1.1rem] p-0.5 rounded-[50%] bg-white text-black fa-brands fa-twitter"></i></span> @CS — Ticket System</a>
          <a className="link link-hover"><span><i class="text-[1rem] p-1 rounded-[50%] bg-white text-black fa-brands fa-linkedin-in"></i></span> @CS — Ticket System</a>
          <a className="link link-hover"><span><i class="text-[1rem] p-1 rounded-[50%] bg-white text-black fa-brands fa-facebook"></i></span> @CS — Ticket System</a>
          <a className="link link-hover"><span><i class="text-[1rem] p-1 rounded-[50%] bg-white text-black fa-solid fa-envelope"></i></span> support@cst.com</a>
        </nav>
      </footer>
      <div className='border-t border-zinc-500 bg-neutral text-white text-center'>
        <h1 className='pt-3 pb-3'>© 2025 CS — Ticket System. All rights reserved.</h1>
      </div>
      
    </>
  )
}

export default App
