import "./blog.css"
import { useRef } from "react"

import img1 from "../../assets/Images/blog2.png"
import img2 from "../../assets/Images/blog.png"
import img3 from "../../assets/Images/blog3.png"
import img4 from "../../assets/Images/blog4.png"


const Blog = () => {

    const scrollRef = useRef(null)

    const scrollLeft = () => {
        scrollRef.current.scrollLeft -= 320
    }

    const scrollRight = () => {
        scrollRef.current.scrollLeft += 320
    }

    const blogs = [
        {
            img: img1,
            title: "The One Part of the Vision Pro That Apple Doesn’t Want You to See",
            tag: "Technology"
        },
        {
            img: img2,
            title: "Intel’s CEO Says AI Is the Key to the Company’s Comeback",
            tag: "Technology"
        },
        {
            img: img3,
            title: "Polar ID Is the Face ID Rival for Android Phones.",
            tag: "Security"
        },
        {
            img: img4,
            title: "Polar ID Is the Face ID Rival for Android Phones.",
            tag: "Security"
        }
    ]

    return (

        <section className="blog-container">
            <div className="blog-header">
                <div>
                    <h2>Our Latest Blog and News</h2>
                    <p>Delve into real-world examples where our Technology Solutions, Consulting and Strategy.</p>
                </div>

                <div className="blog-nav">
                    <button onClick={scrollLeft}>←</button>
                    <button onClick={scrollRight}>→</button>
                </div>
            </div>
            <div className="blog-cards" ref={scrollRef}>
                {blogs.map((blog, index) => (
                    <div key={index} className="blog-card">
                        <div className="blog-img">
                            <img src={blog.img} alt="" />
                            <span>{blog.tag}</span>
                        </div>
                        <h3>{blog.title}</h3>
                        <a href="#">Read More →</a>

                    </div>
                ))}

            </div>

        </section>

    )

}

export default Blog