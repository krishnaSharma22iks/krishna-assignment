import "./footer.css"
import logo from "../../assets/icons/logo.png"
import { CiLinkedin } from "react-icons/ci";
import { AiOutlineDiscord } from "react-icons/ai";  
import { FaXTwitter } from "react-icons/fa6";
import { PiTelegramLogoLight } from "react-icons/pi";
import { SlSocialFacebook } from "react-icons/sl";

const Footer = () => {

  return (

    <section className="footer-wrapper">
      <div className="cta-box">
        <h2>Do you want truly impressive results?</h2>
        <p>
          Ready to elevate your online presence? Get in touch with us today for personalized
          solutions tailored to your business needs.
        </p>

        <div className="cta-points">
          <span>80+ Team Members</span>
          <span>Affordable Pricing Plan</span>
          <span>Growth Oriented Strategies</span>
        </div>

        <button className="cta-btn">Book a Free Consultation</button>

      </div>


      <footer className="footer">

        <div className="footer-col">
          <img src={logo} alt="" className="footer-logo" />

          <p>
            Bee Online takes pride in being a valued partner, providing customized
            solutions designed to help you drive revenue and reach your goals.
          </p>

          <div className="social">
            <span><CiLinkedin/></span>
            <span><AiOutlineDiscord/></span>
            <span><FaXTwitter/></span>
            <span><PiTelegramLogoLight/></span>
            <span><SlSocialFacebook/></span>
          </div>

        </div>


        <div className="footer-col">
          <h4>Company</h4>
          <p>About Us</p>
          <p>Services</p>
          <p>Blog</p>
        </div>


        <div className="footer-col">
          <h4>Support</h4>
          <p>Contact Us</p>
          <p>Privacy Policy</p>
          <p>Terms Conditions</p>
        </div>


        <div className="footer-col">
          <h4>Subscribe Now</h4>

          <div className="subscribe">
            <input type="text" placeholder="Enter email address" />
            <button>➜</button>
          </div>

          <small>By signing up, you agree to receive mail</small>

        </div>

      </footer>

      <div className="copyright">
        @ Copyright 2024 Beeonline
      </div>

    </section>

  )

}

export default Footer