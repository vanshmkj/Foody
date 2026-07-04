import React from 'react'
import { Outlet } from 'react-router-dom'
import Footer from './components/footer/Footer'
import Header from './components/header/Header'
import useLenis from './hooks/useLenis'

function Layout(){
  // Initialize Lenis smooth scrolling
  useLenis();

  return (
    <>
        <Header/>
        <Outlet/>
        <Footer/>
    </>
  )
}

export default Layout
