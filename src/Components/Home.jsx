import React from 'react'
import { useStore } from '../../Zustand/store'
import Navbar from '../Components/Navbar'
import Hero from '../Components/Hero'
import About from '../Components/About'
import Proyects from '../Components/Proyects'
import Contacts from '../Components/Contacts'

const Home = () => {
  const { t } = useStore()

  return (
    <div>
      <Navbar></Navbar>
      <Hero></Hero>
      <Proyects></Proyects>
      <About></About>
      <Contacts></Contacts>
      <footer className="site-footer">
        <a href="#hero" className="brand-mark" aria-label="Claudio Barlassina, inicio">
          CB<span>↗</span>
        </a>
        <p>© {new Date().getFullYear()} Claudio Barlassina</p>
        <a href="#hero" className="back-to-top" aria-label={t.navbar.home}>↑</a>
      </footer>
    </div>
  )
}

export default Home
