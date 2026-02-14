import React from 'react'
import { Link } from 'react-router-dom'

const BottomText = () => {
  return (
    <div className='flex items-center justify-center gap-2'>
      <div className='border-3 hover:border-[#D3DF50] hover:text-[#D3DF50] leading-[7vw] border-white rounded-full px-10 uppercase'>
        <Link className='text-[5vw] mt-6' to='/projects'>Projects</Link>
      </div>
      <div className='border-3 hover:border-[#D3DF50] hover:text-[#D3DF50] leading-[7vw] border-white rounded-full px-10 uppercase'>
        <Link className='text-[5vw] mt-6' to='/agence'>Agence</Link>
      </div>
    </div>
  )
}

export default BottomText