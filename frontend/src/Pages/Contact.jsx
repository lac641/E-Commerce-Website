import React from 'react'
import Title from '../Components/title'
import { assets } from '../assets/assets'
import Newsletter from '../Components/Newsletter'

const Contact = () => {
  return (
    <div>


      <div className='text-ceenter text-2xl pt-10 border-t'>
        <Title text1={'CONTACT'} text2={'US'}/>
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        <img className='w-full md:max-w-[480px]' src={assets.contact} alt="" />
        <div className='flex flex-col justify-center items-start gap-6'>
        <p  className='font-semibold text-xl text-gray-600'>Our Supervisors</p>
        <p className='text-gray-500'>Norah-Inspired <br /> Area N, Wordbank, Imo-State</p>
        <p className='text-gray-500'> Tel: +234 816 612 6264 <br /> kasmart62@gmail.com</p>
        <p className='font-semibold text-xl text-gray-600'>Careers at Norah-Inspired</p>
                <p className='text-gray-500'>Learn more about our team and job openings</p>
       <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>Explore Jobs</button>
        </div>
      </div>


      <Newsletter/>

    </div>
  )
}

export default Contact