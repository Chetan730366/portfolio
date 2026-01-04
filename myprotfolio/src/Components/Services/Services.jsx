import React from 'react'
import { FaPenRuler } from "react-icons/fa6";
import { FaPenNib } from "react-icons/fa6";
import { FaLaptopCode, } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";



import './Services.css'

const Services = () => {

    const renderSericeDate = ServicesDate.map(Service => {
        return (
            <div className='card design' key={Services.id}>
                <span className='Service-icon'>
                    {Service.icon}</span>
                <h4 className='m-block-1 '>{Service.title}</h4>
                <p className='m-block-1 hide-text'>{Service.description}</p>
                <a href='#' className='link'>Learn More</a>
                &nbsp;
                <FaArrowRight className='arrow green-text' />
            </div>
        )
    })
    return (
        <section>
            <div className='wrapper p-block-9 border-btm'>
                <div className="flex between gap-4">
                    <div>
                        {/* <span className='sub-text overlay-text' datatype='services'>My  Specializatio</span> */}
                        <h2>
                            <span className='green-text'>Services</span> I Provide
                        </h2>
                    </div>
                    <a href='#' className='btn self-end'> View All Service</a>
                </div >
                <div className='flex gap-2 stretch mt-5'>
                    {renderSericeDate}

                </div>

            </div>
        </section>
    )
}

export default Services


const ServicesDate = [
    {
        id: 1,
        title: 'UI/UX desigh',
        description: 'Here are some short, punchy "About Us" one-liners (taglines) for different styles',
        icon: <FaPenRuler />,

    },

    {
        id: 2,
        title: ' Application desigh',
        description: 'Here are some short, punchy "About Us" one-liners (taglines) for different styles',
        icon: <FaPenNib />,

    },
    {
        id: 3,
        title: 'web desigh',
        description: 'Here are some short, punchy "About Us" one-liners (taglines) for different styles',
        icon: <FaLaptopCode />
        ,

    },
]