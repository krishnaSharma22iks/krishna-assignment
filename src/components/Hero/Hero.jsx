import React from 'react'
import "./hero.css"
import icon from "../../assets/icons/logoipsume.png"

const Hero = () => {
  
  return (
    <>
      <section>
        <div className="container">
          <div className='content' >
            <div className="left ">
              <h2 className='text'>Your Vision, Our Expertise!</h2>
              <h1 className='text'>Award-Winning Digital Marketing Agency for High-Growth Brands</h1>
              <p className='text'>We help brands in speeding up their growth through strategic marketing, brand experiences that are powerful and focused on performance execution. Our solutions are designed to deliver real, measurable ROI as we build like driving traffic, improving conversions and creating digital ​‍​‌‍​‍‌​‍​‌‍​‍‌assets.</p>
              <button>Get A Free Quote</button>
            </div>
            
            <div className="sm-left">
              <h3 className='text'>Your Vision, Our Expertise!</h3>
              <h1 className='text'>We Help <br />Compa</h1>

              <p className='text'>Empowering bold ideas, we guide startups from
                                  concept to market leadership, propelling them
                                  toward success with expert support and
                                  strategic direction.</p>
              <div className="btn">
                <button id='btn-one'>Get A Free Quote</button>
                <button id='btn-two'>Learn More</button>
              </div>
             
             <div className='info'>
               <p>Join 5,000+ companies already growing</p>
               <div className="img">
               {[...Array(4)].map((_, i) => (
               <img className='img-sm' key={i} src={icon} alt="icon" />
               ))}
               </div>
             </div>

            </div>

            <div className="right">
            </div>
          </div>
      </div>

      <div className='icons'>
        {[...Array(7)].map((_, i) => (
               <img className='img-sm' key={i} src={icon} alt="icon" />
               ))}
      </div>

      </section>
    </>
  )
}

export default Hero