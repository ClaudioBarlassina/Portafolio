import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { Typewriter } from 'react-simple-typewriter'
import { SiJavascript, SiMongodb, SiNodedotjs, SiReact, SiSupabase } from 'react-icons/si'
import { useStore } from '../../Zustand/store'

const Hero = () => {
  const { lang, t } = useStore()
  const heroRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const descriptionRef = useRef(null)

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const heroEl = heroRef.current
    if (!heroEl) return

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })

      intro.fromTo(
        titleRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, clearProps: 'transform' }
      )

      intro.fromTo(
        subtitleRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, clearProps: 'transform' },
        '-=0.36'
      )

      intro.fromTo(
        descriptionRef.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out', clearProps: 'transform' },
        '-=0.3'
      )

      intro.fromTo(
        heroEl.querySelectorAll('.hero-actions a'),
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.08, clearProps: 'transform' },
        '-=0.28'
      )
    }, heroRef)

    const particles = []

    for (let i = 0; i < 10; i++) {
      const p = document.createElement('div')
      p.style.cssText = `
        position: absolute;
        width: ${Math.random() * 4 + 2}px;
        height: ${Math.random() * 4 + 2}px;
        background: rgba(0, 217, 255, ${Math.random() * 0.2 + 0.06});
        border-radius: 50%;
        pointer-events: none;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        z-index: 0;
      `
      heroEl.appendChild(p)
      particles.push(p)

      gsap.to(p, {
        y: `-=${Math.random() * 50 + 30}`,
        x: `+=${(Math.random() - 0.5) * 40}`,
        opacity: Math.random() * 0.3 + 0.15,
        duration: Math.random() * 4 + 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: Math.random() * 3,
      })
    }

    return () => {
      particles.forEach((p) => {
        gsap.killTweensOf(p)
        p.remove()
      })
      ctx.revert()
    }
  }, [])

  return (
    <section id="hero" className="hero" ref={heroRef}>
      <div className="hero-overlay" />
      <div className="hero-content">
        <div className="cont-pri">
          <p className="hero-kicker">{t.home.title.replace('Claudio Barlassina', '').replace(/[,\s]+$/, '')}</p>
          <h1 ref={titleRef}>Claudio <span className="name-accent">Barlassina</span></h1>
          <h2 ref={subtitleRef} className="hero-role">
            <Typewriter
              key={lang}
              words={[t.home.subtitle]}
              cursor
              cursorStyle="|"
              typeSpeed={100}
              deleteSpeed={0}
              delaySpeed={10000}
            />
          </h2>
          <p ref={descriptionRef}>{t.home.description}</p>
          <div className="hero-actions">
            <a href="#projects" className="enlases">{t.home.button} <span aria-hidden="true">→</span></a>
            <a href="#contact" className="enlases enlases-outline">{t.navbar.contact}</a>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-visual-glow" />
          <img
            src="/hero-notebook.png"
            alt=""
            width={1672}
            height={941}
            fetchPriority="high"
          />
          <span className="hero-code-label">{"<build.ideas />"}</span>
        </div>
      </div>
      <div className="hero-techline" aria-label={lang === 'es' ? 'Tecnologías principales' : 'Main technologies'}>
        <span className="techline-item"><SiReact aria-hidden="true" />React</span>
        <i />
        <span className="techline-item"><SiJavascript aria-hidden="true" />JavaScript</span>
        <i />
        <span className="techline-item"><SiNodedotjs aria-hidden="true" />Node.js</span>
        <i />
        <span className="techline-item"><SiMongodb aria-hidden="true" />MongoDB</span>
        <i />
        <span className="techline-item"><SiSupabase aria-hidden="true" />Supabase</span>
      </div>
    </section>
  )
}

export default Hero
