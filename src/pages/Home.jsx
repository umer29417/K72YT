import React from 'react'
import Video from '../components/home/Video'
import HomeHero from '../components/home/HomeHero'
import BottomText from '../components/home/BottomText'

const Home = () => {
  return (
    <div>
      <div className='h-screen w-screen fixed'>
        <Video />
      </div>
      <div className='h-screen w-screen relative flex flex-col justify-between'>
        <HomeHero />
        <BottomText />
      </div>
    </div>
  )
}

export default Home