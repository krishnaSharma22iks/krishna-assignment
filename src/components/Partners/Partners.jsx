import "./partners.css"

import pimg from "../../assets/icons/partner.png"
import pimg2 from "../../assets/icons/partner2.png"
import pimg3 from "../../assets/icons/partner3.png"
import pimg4 from "../../assets/icons/partner4.png"
import pimg5 from "../../assets/icons/partner5.png"

import lpimg from "../../assets/icons/l-partner.png"
import lpimg2 from "../../assets/icons/l-partner2.png"
import lpimg3 from "../../assets/icons/l-partner3.png"
import lpimg4 from "../../assets/icons/l-partner4.png"
import lpimg5 from "../../assets/icons/l-partner5.png"
import lpimg6 from "../../assets/icons/l-partner6.png"
import lpimg7 from "../../assets/icons/l-partner7.png"
import lpimg8 from "../../assets/icons/l-partner8.png"

const Partners = () => {

  const imgs = [
    { img: pimg },
    { img: pimg2 },
    { img: pimg3 },
    { img: pimg4 },
    { img: pimg5 }
  ]

  const licensed = [
    { img: lpimg },
    { img: lpimg2 },
    { img: lpimg3 },
    { img: lpimg4 },
    { img: lpimg5 },
    { img: lpimg6 },
    { img: lpimg7 },
    { img: lpimg8 }
  ]

  return (

    <section className="partners-container">

      <div className="p-heading">
        <h1>Our Technology Partners</h1>
      </div>

      <div className="partners-brand desktop">

        {imgs.map((img, index) => (
          <div key={index} className="images">
            <img src={img.img} alt="" />
          </div>
        ))}

      </div>

      <div className="partners-brand mobile">

        <marquee scrollamount="6">

          {imgs.map((img, index) => (
            <img key={index} src={img.img} alt="" />
          ))}

        </marquee>

      </div>


      <div className="p-heading">
        <h1>Partnere Tools</h1>
      </div>

      <div className="partners-brand desktop">

        {licensed.map((img, index) => (
          <div key={index} className="images">
            <img src={img.img} alt="" />
          </div>
        ))}

      </div>

      <div className="partners-brand mobile">

        <marquee scrollamount="6">

          {licensed.map((img, index) => (
            <img key={index} src={img.img} alt="" />
          ))}

        </marquee>

      </div>

    </section>

  )

}

export default Partners