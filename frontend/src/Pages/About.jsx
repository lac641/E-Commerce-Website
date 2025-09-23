import React from 'react'
import Title from '../Components/Title'
import { assets } from '../assets/assets'
import Newsletter from '../Components/Newsletter'
const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'}/>
      </div>


      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.About} alt="" />
      <div className='flex flex-col justify-center gap-6 md:w-2/4 text-black-600'>
      <p>Norah-Inspired is a fashion brand that goes beyond just sewing clothes; it creates beauty, elegance, and confidence in every outfit. Each piece is carefully designed to bring out the best in you, combining unique styles with high-quality fabrics that are both comfortable and long-lasting. When you wear Norah-Inspired, you don’t just wear clothes—you wear confidence.</p>
      <p>The brand pays great attention to detail, making sure that every stitch and finish reflects excellence. Whether you are dressing for a casual outing, a special occasion, or even professional wear, Norah-Inspired offers versatile designs that make you stand out anywhere you go. It is fashion that speaks for you, fashion that makes you feel proud, and fashion that is affordable without losing its touch of luxury.</p>
      <p>Choosing Norah-Inspired means supporting a brand that values its customers and takes pride in satisfying them. It means embracing creativity, supporting local talent, and owning clothes that boost your confidence and style. With Norah-Inspired, you are not just buying clothes; you are investing in elegance, comfort, and class.</p>
      </div>
      </div>


      <div className='text-4xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'}/>
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
<b className='text-2xl'>Quality Assurance:</b>
<p className='text-gray-600'>Norah-Inspired is not just about fashion; it is about creating a lifestyle where elegance meets comfort. Every outfit is a story carefully crafted to make you feel confident, bold, and unforgettable. The designs are modern yet timeless, giving you pieces you can proudly wear today and still love for years to come. When you step out in Norah-Inspired, you carry with you more than just clothes—you carry style, quality, and the assurance that you will always turn heads for the right reasons. It is fashion with meaning, fashion with passion, and fashion that m</p>
       
        </div>

            <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
              <b className='text-2xl'>Our Conversations:</b>
              <p className='text-gray-600'>When we talk about Norah-Inspired, it’s more than just a fashion brand—it’s a conversation between style and confidence. Every design speaks directly to you, reminding you that you deserve to look good, feel comfortable, and stand out with elegance. Norah-Inspired doesn’t just give you clothes; it gives you a voice through fashion, a way to express who you are without saying a word. It is like having a friend who understands your style, listens to your needs, and creates outfits that truly tell your story. With Norah-Inspired, our conversations are written in fabric, colors, and designs that leave a lasting impression wherever you go.</p>
            </div>

            <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
              <b className='text-2xl'>Exceptional customer services:</b>
              <p className='text-gray-600'>At Norah-Inspired, the conversation doesn’t end when you buy an outfit—it continues with the way you are treated. Exceptional customer service is at the heart of everything we do. Every client is more than just a customer; they are family. From the moment you reach out, you are welcomed with warmth, patience, and genuine care. We listen closely to your needs, pay attention to every detail, and ensure you walk away not just satisfied, but delighted. With Norah-Inspired, you don’t only get clothes that fit perfectly, you get an experience that makes you feel valued, respected, and appreciated.</p>
              
              </div> 



      </div>


      <Newsletter/>
    </div>
  )
}

export default About