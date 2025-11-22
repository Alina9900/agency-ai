import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
import ServiceCard from './ServiceCard'
function Services() {
    const serviceData=[
        {
            title:"Advertising",
            description:"We turn bold ideas into powerful digital solutions that,connect,engage...",
            icons:assets.ads_icon
        },
         {
            title:"Content Marketing",
            description:"We help you execute your plan and deliver results. ",
            icons:assets.marketing_icon
        },
         {
            title:"Content Writing",
            description:"We help you create a marketing strategy that derives results.",
            icons:assets.content_icon
        },
         {
            title:"Social media",
            description:"We help you build a strong social media presence and engage with your audience ",
            icons:assets.social_icon
        },
       
    ]
  return (
    <div id="services" className='relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:p-40 pt-20 text-gray-700 dark:text-white'>
      <img src={assets.bgImage2} alt="" className='absolute -top-110 -left-70 -z-1 dark:hidden' />
      <Title title='How can we help?' decription="From strategy to execution, we draft digital soltuions that move your business forward. "/>
      <div className='flex flex-col md:grid grid-cols-2'>
        {
            serviceData.map((service,index)=>(
                <ServiceCard key={index} service={service} index={index}/>
            ))
        }
      </div>
    </div>
  )
}

export default Services
