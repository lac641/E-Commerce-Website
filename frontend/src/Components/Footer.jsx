import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
<div>
    <img src={assets.NorahLogo} className='mb-5 w-32' alt="" />
    <p className='w-full md:w-2/3 text-gray-600'>
       Norah-Inspired is a fashion brand committed to creating stylish, high-quality clothing that combines elegance, comfort, and versatility. Each piece is thoughtfully designed to empower you, making every outfit a statement of confidence and personal style. We take pride in attention to detail, quality fabrics, and exceptional customer care, ensuring you always feel your best.
    </p>
</div>
<div>
    <p className='text-xl font-medium mb-5'>COMPANY</p>
    <ul className='flex flex-col gap-1 text-gray-600'>
<li>Home</li>
<li>About us</li>
<li>Delivery</li>
<li>Privacy Policy</li>
    </ul>
</div>

<div>
    <p className='text-xl font-medim mb-5'>GET IN TOUCH</p>
    <ul className='flex flex-col gap-1 text-gray-600'>
<li>+91-5445-2159</li>
<li>contact@lawrenceleo579@gmail.com</li>
    </ul>
</div>
        </div>

        <div>
            <hr />
            <p className='py-5 text-sm text-center'> Copyright 2025@NorahInspired.com. All Rights Reserved </p>
        </div>
    </div>
  )
}

export default Footer