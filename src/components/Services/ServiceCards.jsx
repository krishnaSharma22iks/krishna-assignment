import React from 'react'
import { BiRightArrowAlt } from "react-icons/bi";
import { GoArrowUpRight } from "react-icons/go";
import { PiLightbulbFilamentDuotone } from "react-icons/pi";
import { CgPerformance } from "react-icons/cg";
import { CgWebsite } from "react-icons/cg";
import { HiOutlineLightBulb } from "react-icons/hi";
import { TbBrandHeadlessui } from "react-icons/tb";

const ServiceCards = () => {

  const cards = [
    {icon:<PiLightbulbFilamentDuotone/>,
      title: "Seo",
      text:"We improve your website's ranking, increase organic traffic, and build long-term visibility through technical excellence, strategic content, and continuous optimization." ,
    },
    {
      icon:<CgPerformance/>,
      title:"Performance Marketing" ,
      text: "Our team increases your ROI by creating results-based paid advertising campaigns on Google, Meta, and other platforms.",
    },
    {
      icon:<CgWebsite />,
      title:"Website Development",
      text: "At Bee Online, we offer customised website development options that are suitable for your business needs and goals.",
    },
    {
      icon:<HiOutlineLightBulb />,
      title: "Website Maintenance",
      text: "We take care of security updates, backups, monitoring, and fixes in order to maintain your online presence that operates without interruption at all 24/7."
    },
    {
      icon:<TbBrandHeadlessui />,
      title: "UI/UX Design",
      text: "We deliver user-centered design that transforms customer journeys, improves engagement, and improves conversion rates across your entire digital ecosystem.",
    }
  ]
  

  return (
    <>
      <section className='cards-container'>
        <div className='cards-gride'>
            <div className='offer-card'> 
              <h1 className='service-h'>What We Offer </h1>
              <p>“Bee Online delivers tailored digital marketing, MLM strategies, website development and AI/ML-driven campaigns for your business.”</p>
              <button className='lets-talk'>Let's Talk<GoArrowUpRight/></button>
            </div>
            {
              cards.map((card,index)=>(
              <div className='card-div' key={card.index}> 
              <h1><span>{card.icon}</span>  {card.title} </h1>
              <p>{card.text}</p>
              <button className='learn-more'>Learn More <BiRightArrowAlt/></button>
            </div>
              ))
            }
             
        </div>
      </section>
    </>
  )
}

export default ServiceCards