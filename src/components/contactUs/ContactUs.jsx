import React from 'react'

function ContactUs() {
  return (
    <div className='bg-gray-50 py-12 md:py-20'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-10'>
        <div className='text-center mb-12'>
          <h2 className='text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-black mb-4'>Contact Us</h2>
          <div className='w-24 h-1 bg-gray-800 mx-auto'></div>
        </div>

        <div className='flex flex-col lg:flex-row gap-8 lg:gap-12 items-center justify-center'>
          {/* Contact Info Card */}
          <div className='w-full lg:w-1/2'>
            <div className='bg-white rounded-3xl shadow-xl p-8 md:p-10'>
              <div className='mb-8'>
                <h3 className='text-2xl md:text-3xl font-bold text-black mb-3'>Get in touch:</h3>
                <p className='text-gray-600'>Fill in the form to start a conversation</p>
              </div>
              
              <div className='flex flex-col gap-6'>
                <div className='flex gap-4 items-start hover:translate-x-2 transition-transform duration-200'>
                  <div className='bg-gray-100 p-3 rounded-xl'>
                    <svg
                        fill="none"
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="1.5"
                        viewBox="0 0 24 24"
                        className="w-6 h-6 text-gray-700"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="1.5"
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="1.5"
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                    </svg>
                  </div>
                  <div>
                    <h4 className='font-semibold text-black mb-1'>Address</h4>
                    <p className='text-gray-600'>Acme Inc, Street, State, Postal Code</p>
                  </div>
                </div>

                <div className='flex gap-4 items-start hover:translate-x-2 transition-transform duration-200'>
                  <div className='bg-gray-100 p-3 rounded-xl'>
                    <svg
                        fill="none"
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="1.5"
                        viewBox="0 0 24 24"
                        className="w-6 h-6 text-gray-700"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="1.5"
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                    </svg>
                  </div>
                  <div>
                    <h4 className='font-semibold text-black mb-1'>Phone</h4>
                    <p className='text-gray-600'>+91 1234567890</p>
                  </div>
                </div>

                <div className='flex gap-4 items-start hover:translate-x-2 transition-transform duration-200'>
                  <div className='bg-gray-100 p-3 rounded-xl'>
                    <svg
                        fill="none"
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="1.5"
                        viewBox="0 0 24 24"
                        className="w-6 h-6 text-gray-700"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="1.5"
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                    </svg>
                  </div>
                  <div>
                    <h4 className='font-semibold text-black mb-1'>Email</h4>
                    <p className='text-gray-600'>info@acme.org</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className='w-full lg:w-1/2'>
            <div className='bg-white rounded-3xl shadow-xl p-8 md:p-10'>
              <form className='flex flex-col gap-4'>
                <input 
                  type="text" 
                  placeholder='Full Name' 
                  className='h-12 w-full rounded-xl px-4 border-2 border-gray-200 focus:border-gray-400 focus:outline-none transition-colors'
                />
                <input 
                  type="email" 
                  placeholder='Email' 
                  className='h-12 w-full rounded-xl px-4 border-2 border-gray-200 focus:border-gray-400 focus:outline-none transition-colors'
                />
                <input 
                  type="tel" 
                  placeholder='Telephone Number' 
                  className='h-12 w-full rounded-xl px-4 border-2 border-gray-200 focus:border-gray-400 focus:outline-none transition-colors'
                />
                <textarea 
                  placeholder='Your Message' 
                  rows={4}
                  className='w-full rounded-xl px-4 py-3 border-2 border-gray-200 focus:border-gray-400 focus:outline-none transition-colors resize-none'
                ></textarea>
                <button className='bg-black hover:bg-gray-800 h-12 w-full text-white text-base font-semibold rounded-xl shadow-lg hover:shadow-xl hover:shadow-gray-400/30 transition-all duration-300 hover:-translate-y-0.5'>Submit</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactUs