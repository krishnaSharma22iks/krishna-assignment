import "./tools.css"
import { useState } from "react"
import logo from "../../assets/icons/test.png"
import img from "../../assets/icons/t.png"
import img2 from "../../assets/icons/t2.png"
import img3 from "../../assets/icons/t3.png"


const Tools = () => {

  const testimonials = [
    {
      title: "Superb Work! Amazing Performance!",
      text: "Explore BO’s behind-the-scenes impact when we lowered the CAC from INR 9,960 to INR 4,500 through strategic digital marketing.",
      name: "Candere | Kalyan Jewellers",
      sub: "A Kalyan Jewellers Company",
      logo: logo
    },
    {
      title: "Great Marketing Strategy!",
      text: "Our online reach improved and we achieved better conversions with optimized campaigns.",
      name: "Candere | Kalyan Jewellers",
      sub: "A Kalyan Jewellers Company",
      logo: logo
    },
    {
      title: "Excellent Results!",
      text: "The marketing campaigns helped us grow our business and reach new customers.",
      name: "Candere | Kalyan Jewellers",
      sub: "A Kalyan Jewellers Company",
      logo: logo
    }
  ]

  const [index, setIndex] = useState(0)

  const next = () => {
    if (index < testimonials.length - 1) {
      setIndex(index + 1)
    }
  }

  const prev = () => {
    if (index > 0) {
      setIndex(index - 1)
    }
  }

  return (

    <section className="testimonial-container">
      <div className="testimonial-left">
        <h2>Our Testimonial</h2>
        <p>A SYMPHONY OF SATISFIED VOICES!</p>
      </div>

       <div className="sm-size">
        <h4>Our Awards:</h4>
        <div className="image-ts">
          <img src={img} alt="" />
          <img src={img2} alt="" />
          <img src={img3} alt="" />
        </div>
        <p>Embark on an inspiring journey through the
           harmonious echoes of client satisfaction.
        </p>
        <h3>
          Superb Work! Amazing Performance!
        </h3>
        <p>
          Bee Online played a pivotal role in bringing our
          innovative ideas to life. Their Product
          Development expertise, utilizing agile
          methodologies and continuous feedback loops,
          resulted in a successful product launch. Their
          commitment to excellence is commendable!
        </p>
      </div>

      <div className="testimonial-right">
        <h3>{testimonials[index].title}</h3>
        <p>{testimonials[index].text}</p>
        <div className="client">
          <img src={testimonials[index].logo} alt="" />

          <div>
            <h4>{testimonials[index].name}</h4>
            <p>{testimonials[index].sub}</p>
          </div>

        </div>

        <div className="nav">
          <button onClick={prev}>←</button>
          <span>{index + 1} / {testimonials.length}</span>
          <button onClick={next}>→</button>
        </div>

      </div>
     

    </section>

  )

}

export default Tools