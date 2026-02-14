import React from 'react'
import Video from './Video'

const HomeHero = () => {
    return (
        <div className='pt-5 text-center'>
            <div className='text-[9.5vw] flex justify-center items-center uppercase leading-[8vw]'>The spark for</div>
            <div className='text-[9.5vw] uppercase leading-[8vw] flex justify-center items-start'>
                all
                <div className='h-[8vw] w-[16vw] rounded-full overflow-hidden mt-3'>
                    <Video />
                </div>
                things</div>
            <div className='text-[9.5vw] uppercase leading-[8vw] flex justify-center items-center'>
                creative
            </div>
        </div>
    )
}

export default HomeHero