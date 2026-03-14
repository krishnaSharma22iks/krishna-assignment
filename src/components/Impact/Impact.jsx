import React from 'react'
import"./impact.css"
import line from "../../assets/icons/line.png"
import ImpactCrads from './ImpactCrads'

const Impact = () => {
  return (
    <>
    <section>
      <div className="clints-container">
        <div className="heading">
          <h1>
            Impact On Clients
            <img src={line} alt="" />
          </h1>
          <p>Your Growth. Your KPIs. Our Commitment.</p>
        </div>
      <ImpactCrads />
      </div>
    </section>
    </>
  )
}

export default Impact