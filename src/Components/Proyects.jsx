import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ProjectCard from './ProjectCard'
import { useStore } from '../../Zustand/store'

const Proyects = () => {
  const { t } = useStore()
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const cardsRef = useRef(null)

  const projects = [
    t.projects[2].ecommerce,
    t.projects[3].postresAntojitos,
    t.projects[4].finanzx,
    t.projects[5].liveTv,
    t.projects[1].cvManager,
  ]

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )

      const cards = cardsRef.current?.children
      if (!cards?.length) return

      gsap.fromTo(
        cards,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.12,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <div id="projects" className="projects-wrapper" ref={sectionRef}>
      <section className="projects">
        <div className="projects-heading">
          <div>
            <p className="section-eyebrow">{t.projects.portfolioLabel}</p>
            <h2 ref={titleRef}>{t.projects.title}</h2>
          </div>
          <a className="projects-more" href="https://github.com/ClaudioBarlassina" target="_blank" rel="noopener noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="projects-card" ref={cardsRef}>
          {projects.map((project, i) => (
            <ProjectCard key={i} project={project} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Proyects
