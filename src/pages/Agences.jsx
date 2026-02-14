import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import React, { useRef, useState } from 'react'
// import '../assets/CAMILLE_480X640_2.jpg'

const Agences = () => {
  gsap.registerPlugin(ScrollTrigger)
  const imgDivRef = useRef(null)
  const imageRef = useRef(null)
  const imageArray =
    [
      "src/assets/Carl_480x640 copy.jpg",
      "src/assets/CAMILLE_480X640_2.jpg",
      "src/assets/Carl_480x640.jpg",
      "src/assets/ChantalG_480x640.jpg",
      "src/assets/joel_480X640_3.jpg",
      "src/assets/MEGGIE_480X640_2.jpg",
      "src/assets/MEL_480X640.jpg",
      "src/assets/Michele_480X640.jpg",
      "src/assets/Olivier_480x640.jpg"
    ]

  useGSAP(function () {
    gsap.to(imgDivRef.current, {
      scrollTrigger: {
        trigger: imgDivRef.current,
        start: 'top 28%',
        end: 'top -70%',
        scrub: true,
        pin: true,
        onUpdate: function (elem) {
          let imgIndex;
          if (elem.progress < 1) {
            imgIndex = Math.floor(elem.progress * imageArray.length);
            console.log(imgIndex);
          }
          else {
            imgIndex = 7;
            console.log(imgIndex);
          }
          imageRef.current.src = imageArray[imgIndex]
        }
      }
    })
  })

  return (
    <div>
      <div className='section1'>
        <div ref={imgDivRef} className='h-[20vw] overflow-hidden w-[15vw] rounded-3xl top-40 absolute left-[30vw]'>
          <img ref={imageRef} className='h-full w-full' src='src\assets\CAMILLE_480X640_2.jpg' />
        </div>
        <div className='relative'>
          <div className='mt-[55vh]'>
            <h1 className='text-[20vw] uppercase leading-[17vw] text-center'>SEVEN7Y <br />
              TWO
            </h1>
          </div>
          <div className='pl-[40%] mt-20'>
            <p className='text-5xl' >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; We’re inquisitive and open-minded, and we make sure creativity crowds out ego from every corner. A brand is a living thing, with values, a personality and a story. If we ignore that, we can achieve short-term success, but not influence that goes the distance. We bring that perspective to every brand story we help tell.</p>
          </div>
        </div>
      </div>
      <div className="section2 h-screen">

      </div>
    </div>
  )
}

export default Agences