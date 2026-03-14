import"./impact.css"
import { useState } from "react"
import image1 from "../../assets/Images/client.jpg"
import image2 from "../../assets/Images/client2.jpg"
import image3 from "../../assets/Images/client3.jpg"
import image4 from "../../assets/Images/client4.jpg"

const ImpactCrads = () => {

  const [index,setIndex] = useState(0);
  
  const next = () =>{
    setIndex(index + 1)
  }

  const prev = () =>{
    setIndex(index - 1)
  }

  const cards = [
    {
      img:image1,
      title:"Traffic Growth"
    },
     {
      img:image2,
      title:"Lead quality"
    },
     {
      img:image3,
      title:"Cost per acquisition"
    },
     {
      img:image4,
      title:"Conversion rate improvement"
    },
  ]

  return (
    <>
      <section className="client-card-container">
                {
                  cards.map((card,index)=>(
                    <div key={index} className="clients-card">
                    <div  className="image">
                  <img src={card.img} alt="" />
                  <h3>
                    {card.title}
                  </h3>
                </div>
            </div>
                  ))
                }
            
            
      </section>  
    </>
  )
}

export default ImpactCrads