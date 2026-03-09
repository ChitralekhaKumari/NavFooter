import React from 'react'
import Link from 'next/link'

const Layout = ({ children }) => {
    const menus = [
        {
            label: "Home",
            link: "/"
        },
        {
            label: "Products",
            link: "/products"
        },
        {
            label: "Cards",
            link: "/cards"
        },
        {
            label: "Login",
            link: "/login"
        },
        // {
        //     label: "Register Now",
        //     link: "/signup"
        // },
    ]

    const socialLinks = [
        {
            label: "Facebook",
            link: "",
            icon: "ri-facebook-circle-line"
        },
        {
            label: "Linkedin",
            link: "",
            icon: "ri-linkedin-fill"
        },
        {
            label: "Twitter",
            link: "",
            icon: "ri-twitter-fill"
        },
        {
            label: "Whatsapp",
            link: "",
            icon: "ri-whatsapp-fill"
        },
        {
            label: "Instagram",
            link: "",
            icon: "ri-instagram-fill",
        }
    ]

    return (
        <>
            <nav className='bg-blue-400 lg:py-6 lg:px-24 py-3 px-6 flex justify-between items-center'>
                <h1 className='text-semibold text-white text-xl hover:text-black'>Commerce</h1>
                <div className='space-x-16 lg:block hidden '>
                    {
                        menus.map((item, index) => (
                            <Link href={item.link} key={index} className='text-white hover:text-black'>{item.label}</Link>
                        ))
                    }
                    <Link href="/signup" className='bg-rose-400 px-12 py-4 rounded text-white hover:bg-gray-700'>Register Now</Link>
                </div>
                <button className='bg-white text-xl w-12 h-12 rounded lg:hidden block'>
                    <i className="ri-menu-3-fill"></i>
                </button>
            </nav>
            <div className='py-16 px-2'>
                {children}
            </div>
            <footer className='bg-slate-900 p-8 grid lg:grid-cols-4 text-white lg:px-24 lg:py-16 lg:gap-0 gap-8'>
                <div>
                    <h1 className='text-white text-xl font-semibold'>Commerce</h1>
                    <p className='text-gray-400 mt-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia deleniti sed ad ducimus sapiente, debitis expedita quod et quae omnis.</p>
                </div>
                <div>
                    <h1 className='text-white text-xl font-semibold'>Usefull Links</h1>
                    <div className='text-gray-400 mt-3 flex flex-col gap-3'>
                        {
                            menus.map((item, index) => (
                                <Link href={item.link} key={index}>{item.label}</Link>
                            ))
                        }
                        <Link href="/singup">Register now</Link>
                    </div>
                </div>

                <div>
                    <h1 className='text-white text-xl font-semibold'>Social Media</h1>
                    <div className='text-gray-400 mt-3 flex flex-col gap-3'>
                        {
                            socialLinks.map((item, index) => (
                                <Link href={item.link} key={index}>
                                    <i className={`${item.icon} text-xl mr-2`}></i>
                                    {item.label}
                                </Link>
                            ))
                        }
                    </div>
                </div>
                <div>
                    <h1 className='text-white text-xl font-semibold'>Contact Us</h1>

                    <form className='text-gray-400 mt-3 flex flex-col gap-5'>
                        <input required className='bg-white p-3 rounded' name='fullname' placeholder='Enter your name here' />
                        <input required className='bg-white p-3 rounded' name='eamil' placeholder='mail@gmail.com' />
                        <textarea required className='bg-white p-3 rounded' name="message" rows={2} />
                        <button className='bg-rose-600 text-white rounded px-5 py-3 w-fit'>Submit</button>
                    </form>
                </div>
            </footer>
        </>
    )
}

export default Layout;