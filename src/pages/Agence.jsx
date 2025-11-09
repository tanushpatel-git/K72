import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import React, { useContext, useEffect, useRef } from 'react'
import PhotoAndPostDescription from '../component/Agence/PhotoAndPostDescription';
import Fotter from '../component/Agence/fotter.jsx'

const Agence = () => {
  gsap.registerPlugin(ScrollTrigger)
  const imageDivRef = useRef(null)
  const imageRef = useRef(null)
  const sectionColorChange = useRef(null)
  const imageArr = [
    'https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7',
    'https://k72.ca/images/teamMembers/Olivier_480x640.jpg?w=480&h=640&fit=crop&s=c13569c0753117d04f1a93cf7b446d64',
    'https://k72.ca/images/teamMembers/Lawrence_480x640.jpg?w=480&h=640&fit=crop&s=0a878205586092164001a9afe0ef4007',
    'https://k72.ca/images/teamMembers/HugoJoseph_480x640.jpg?w=480&h=640&fit=crop&s=f152025b8a59b062d1e7978b5d6544c3',
    'https://k72.ca/images/teamMembers/ChantalG_480x640.jpg?w=480&h=640&fit=crop&s=13093769c4a19cecd291ddcccd898991',
    'https://k72.ca/images/teamMembers/SophieA_480x640.jpg?w=480&h=640&fit=crop&s=fcb556060c29623e706dfbc4eeca87ac',
    'https://k72.ca/images/teamMembers/Michele_480X640.jpg?w=480&h=640&fit=crop&s=ce85dc6d140947736baa739d0e59dab2',
    'https://k72.ca/images/teamMembers/MEL_480X640.jpg?w=480&h=640&fit=crop&s=07c9bfee89816720b873e6748a276af6',
    'https://k72.ca/images/teamMembers/CAMILLE_480X640_2.jpg?w=480&h=640&fit=crop&s=74317575b2d72fd11c5296615c383e4a',
    'https://k72.ca/images/teamMembers/MEGGIE_480X640_2.jpg?w=480&h=640&fit=crop&s=3604b19f8fc7b40f517954147698d847',
    'https://k72.ca/images/teamMembers/joel_480X640_3.jpg?w=480&h=640&fit=crop&s=1cadbf143b3aa916b1b414464acbb4d6'
  ]

  useEffect(() => {
    gsap.to(sectionColorChange.current, {
      backgroundColor: 'black',
      scrollTrigger: {
        trigger: sectionColorChange.current,
        start: 'top top',
        end: 'top -30%',
        scrub: true
      }
    });
  });

  useGSAP(function () {
    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        start: "top 29%",
        end: "top -105%",
        pin: true,
        scrub: true,
        onUpdate: function (ele) {
          let imageIndex;
          if (ele.progress < 1) {
            imageIndex = Math.round(ele.progress * imageArr.length);
          } else {
            imageIndex = imageArr.length - 1
          }
          imageRef.current.src = imageArr[imageIndex];
        }
      }
    })

  })

  return (
    <div className="text-black bg-white">
      <div id='pageStart' className='section1 relative py-1'>
        <div ref={imageDivRef} className=' overflow-hidden h-[20vw] w-[15vw] absolute top-[14.5vw] left-[30.7vw] rounded-4xl'>
          <img ref={imageRef} className='h-full w-full' src="https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7" alt="error" />
        </div>
        <div className='font-[font1] relative'>
          <div className='mt-[55vh]'>
            <h1 className='text-[19vw] text-center uppercase leading-[17vw]'>SEVEN7Y <br />
              TWO</h1>
            <div className='pl-[50vh]'>
              <p className='text-[4vw] leading-15'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;We're inquisitive and open-minded, and we make sure creativity crowds out ego from every corner. A brand is a living thing, with values, a personality and a story. If we ignore that, we can achieve short-term success, but not influence that goes the distance. We bring that perspective to every brand story we help tell.</p>
            </div>
            <div className=' m-50 flex gap-[20vw]'>
              <div>
                <h1 className='text-3xl'>Expertise</h1>
              </div>
              <div>
                <ul className='text-2xl'>
                  <li>Strategy</li>
                  <li>Advertising</li>
                  <li>Branding</li>
                  <li>Design</li>
                  <li>Content</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section2 h-screen mt-20">
        <div className='h-[30vw] w-full flex justify-center gap-20 pt-10 px-10'>
          <div className='w-1/4 h-1/3'>
            <h4 className='text-[1.3vw] leading-7 font-[font2] text-start'>Our Work_ Born in curiosity, raised by dedication and fed with a steady diet of creativity.</h4>
          </div>
          <div className='w-1/4 h-1/3'>
            <h4 className='text-[1.3vw] leading-7 font-[font2] text-start'>Our Creative_ Simmering in an environment where talent can come to a full boil. Encouraged to become the best versions of ourselves</h4>
          </div>
          <div className='w-1/4 h-1/3'>
            <h4 className='text-[1.3vw] leading-7 font-[font2] text-start'>Our Culture_ We're open to each other. Period. The team works together to create a space that makes us proud.</h4>
          </div>
        </div>
      </div>
      <div ref={sectionColorChange} className='section2 -mt-140 flex flex-col items-center justify-center'>
        <div className='mt-50'>
          <PhotoAndPostDescription />
        </div>
        <Fotter/>
      </div>
    </div>
  )
}

export default Agence

