import React, { useEffect, useRef } from 'react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

const PhotoAndPostDescription = () => {
    gsap.registerPlugin(ScrollTrigger)
    const mainPageRef = useRef(null)
    const firstPageRef = useRef(null)
    const secondPageRef = useRef(null)
    const thirdPageRef = useRef(null)
    const forthPageRef = useRef(null)
    const fifthPageRef = useRef(null)
    let imageChange1 = -1 + Math.ceil(Math.random() * 11);
    let imageChange2 = -1 + Math.ceil(Math.random() * 11);
    if (imageChange1 === imageChange2) {
        imageChange1 = -1 + Math.ceil(Math.random() * 11);
    }


    // here is a code of image and detail of emplou

    const detailArr = [
        {
            image1: 'https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7',
            name1: "Carl",
            post1: "Bussiness Lead",
            heading1: "GODBOUTB",
            image2: 'https://k72.ca/images/teamMembers/Olivier_480x640.jpg?w=480&h=640&fit=crop&s=c13569c0753117d04f1a93cf7b446d64',
            name2: "SÉBASTIEN",
            post2: "Associate Creative Director",
            heading2: "ROY"
        },
        {
            image3: 'https://k72.ca/images/teamMembers/Lawrence_480x640.jpg?w=480&h=640&fit=crop&s=0a878205586092164001a9afe0ef4007',
            name3: "STÉPHANIE",
            post3: "Account Manager",
            heading3: "BRUNELLE",
            image4: 'https://k72.ca/images/teamMembers/HugoJoseph_480x640.jpg?w=480&h=640&fit=crop&s=f152025b8a59b062d1e7978b5d6544c3',
            name4: "OLIVIER",
            post4: "Graphic Designer",
            heading4: "DUCLOS"
        },
        {
            image5: 'https://k72.ca/images/teamMembers/ChantalG_480x640.jpg?w=480&h=640&fit=crop&s=13093769c4a19cecd291ddcccd898991',
            name5: "LOU",
            post5: "Account Manager",
            heading5: "GRAVEL-JEAN",
            image6: 'https://k72.ca/images/teamMembers/SophieA_480x640.jpg?w=480&h=640&fit=crop&s=fcb556060c29623e706dfbc4eeca87ac',
            name6: "ISABELLE",
            post6: "Senior Director",
            heading6: "BEAUCHEMIN"
        },
        {
            image7: 'https://k72.ca/images/teamMembers/Michele_480X640.jpg?w=480&h=640&fit=crop&s=ce85dc6d140947736baa739d0e59dab2',
            name7: "ALEX",
            post7: "Art Director",
            heading7: "SAUVAGEAU",
            image8: 'https://k72.ca/images/teamMembers/MEL_480X640.jpg?w=480&h=640&fit=crop&s=07c9bfee89816720b873e6748a276af6',
            name8: "CAMILLE",
            post8: "Copywriter",
            heading8: "BRIÈRE"
        },
        {
            image9: 'https://k72.ca/images/teamMembers/CAMILLE_480X640_2.jpg?w=480&h=640&fit=crop&s=74317575b2d72fd11c5296615c383e4a',
            name9: "MICHÈLE",
            post9: "Director of Strategy",
            heading9: "RIENDEAU",
            image10: 'https://k72.ca/images/teamMembers/MEGGIE_480X640_2.jpg?w=480&h=640&fit=crop&s=3604b19f8fc7b40f517954147698d847',
            name10: "CHANTAL",
            post10: "Creative Director",
            heading10: "GOBEIL"
        }
    ]

    // here is a code of animation 

    useEffect(() => {
        const anim = gsap.context(() => {
            gsap.to(secondPageRef.current, {
                scrollTrigger: {
                    trigger: mainPageRef.current,
                    start: 'top top',
                    end: 'bottom bottom',
                    pin: firstPageRef.current
                }
            });
            gsap.to(thirdPageRef.current, {
                scrollTrigger: {
                    trigger: mainPageRef.current,
                    start: 'top -100%',
                    end: 'bottom bottom',
                    pin: secondPageRef.current
                }
            });
            gsap.to(forthPageRef.current, {
                scrollTrigger: {
                    trigger: mainPageRef.current,
                    start: 'top -200%',
                    end: 'bottom bottom',
                    pin: thirdPageRef.current
                }
            });
            gsap.to(fifthPageRef.current, {
                scrollTrigger: {
                    trigger: mainPageRef.current,
                    start: 'top -300%',
                    end: 'bottom bottom',
                    pin: forthPageRef.current
                }
            });
        });
        return () => anim.revert()
    });
    return (
        <div ref={mainPageRef} className='imageAnimation h-[500vh] flex justify-center flex-col w-full items-center relative'>

            {/* this is a animation point */}


            <section className=' absolute top-0 -left-[16vw]'>
                <div className='h-screen w-[37vw] bg-black rounded-4xl overflow-hidden'>
                    <img ref={firstPageRef} className='object-cover w-full h-full ' src="https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7" alt="error" />
                    <div className='animationOnSection2 h-[30vh] w-full flex items-center gap-[70vw] absolute top-30 right-0 z-0'>
                        <h1 className='text-[10vw] top-0 font-[font2] uppercase text-[#D3FD50] '>Carl</h1>
                        <h1 className='text-[10vw] top-0 font-[font2] uppercase text-[#D3FD50] '>Carl</h1>
                    </div>
                    <div className='animationOnSection2 h-[30vh] w-full flex items-center gap-[70vw] absolute top-130 right-0'>
                        <div className='flex justify-center items-center z-3 '>
                            <h1 className='text-[10vw] top-0 font-[font2] uppercase text-[#D3FD50]'>GODBOUT</h1>
                            <h4 className='text-white text-4xl bottom-0 font-[font2] uppercase whitespace-nowrap'>Bussiness lead</h4>
                        </div>
                    </div>
                </div>
            </section>

            {/* this is a second animation page  */}


            <section className=' absolute -left-[16vw] top-[100vh]'>
                <div className='h-screen w-[37vw] bg-black rounded-4xl overflow-hidden z-1'>
                    <img ref={secondPageRef} className='object-cover w-full h-full ' src="https://k72.ca/images/teamMembers/SophieA_480x640.jpg?w=480&h=640&fit=crop&s=fcb556060c29623e706dfbc4eeca87ac" alt="error" />
                    <div className='animationOnSection2 h-[30vh] w-full flex items-center gap-[70vw] absolute top-30 right-0 z-0'>
                        <h1 className='text-[10vw] font-[font2] uppercase text-[#D3FD50]'>ALEX</h1>
                        <h1 className='text-[10vw] font-[font2] uppercase text-[#D3FD50]'>ALEX</h1>
                    </div>
                    <div className='animationOnSection2 h-[30vh] w-full flex items-center gap-[70vw] absolute top-130 right-0'>
                        <div className='flex justify-center items-center '>
                            <h1 className='text-[10vw] top-0 font-[font2] uppercase text-[#D3FD50]'>GOBEIL</h1>
                            <h4 className='text-white text-4xl bottom-0 font-[font2] uppercase whitespace-nowrap'>Creative Director</h4>
                        </div>
                    </div>
                </div>
            </section>

            {/* this is a thirdpage animation page */}

            <section ref={thirdPageRef} className='h-screen w-screen absolute top-[200vh]'>
                <div className=' bottomDivOfAgence h-screen w-screen rounded-t-[6vw] overflow-hidden relative'>
                    <img className='imageBottomOfAgence object-bottom h-full w-full' src="https://k72.ca/images/caseStudies/Opto/thumbnailimage_opto.jpg?w=1280&h=960&s=938f0bfb3de1ff2a2846b884eec2d757" alt="" />
                    <div className=' absolute items-center justify-center top-0 left-0 flex flex-col gap-16 h-screen w-full'>
                        <h1 className='text-white font-[font2] text-4xl'>Opto-Réseau</h1>
                        <h1 className='insidePhotoBottomTextOfAgence text-white font-[font2] text-8xl leading-4'>We see you like no other</h1>
                    </div>
                </div>
            </section>


            {/* this is a forthpage animation page */}

            <section ref={forthPageRef} className='h-screen w-screen absolute top-[300vh]'>
                <div className='bottomDivOfAgence h-screen w-screen rounded-t-[6vw] overflow-hidden relative'>
                    <img className='imageBottomOfAgence object-bottom h-full w-full' src="https://k72.ca/images/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img.jpg?w=1280&h=960&s=1d30e394b903c242ad9a4f2cb2463cda" alt="" />
                    <div className=' absolute items-center justify-center top-0 left-0 flex flex-col gap-16 h-screen w-full'>
                        <h1 className='text-white font-[font2] text-4xl'>Lamajeure</h1>
                        <h1 className='insidePhotoBottomTextOfAgence text-white font-[font2] text-8xl leading-4'>Lamajeure</h1>
                    </div>
                </div>
            </section>


            {/* this is a fithpage animation page */}

            <section ref={fifthPageRef} className='h-screen w-screen absolute top-[400vh]'>
                <div className='bottomDivOfAgence h-screen w-screen rounded-t-[6vw] overflow-hidden relative'>
                    <img className='imageBottomOfAgence object-bottom h-full w-full' src="https://k72.ca/images/caseStudies/FRUITE/Fruite_thumbnail_bbq.jpg?w=1280&h=960&s=953c1f702bec28d66d07e95bc1261821" alt="" />
                    <div className=' absolute items-center justify-center top-0 left-0 flex flex-col gap-16 h-screen w-full'>
                        <h1 className='text-white font-[font2] text-4xl'>Lassonde</h1>
                        <h1 className='insidePhotoBottomTextOfAgence text-white font-[font2] text-8xl leading-4'>Fruité</h1>
                    </div>
                </div>
            </section>


        </div>
    )
}

export default PhotoAndPostDescription