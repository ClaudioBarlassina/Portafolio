import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa'
import { useStore } from '../../Zustand/store'
import styles from './ProjectCard.module.css'

export default function ProjectCard({ project }) {
  const { lang } = useStore()

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <div className={styles.imageOverlay} />
        <img
          src={`/${project.image}`}
          alt={project.title}
          className={`${styles.image} ${project.imageFit === 'contain' ? styles.imageContain : ''}`}
          loading="lazy"
        />
        <div className={styles.imageHover}>
          <span>{lang === 'es' ? 'Abrir proyecto' : 'View project'}</span>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.header}>
          <h3 className={styles.title}>{project.title}</h3>
          {project.label && (
            <span className={styles.badge}>{project.label}</span>
          )}
        </div>

        <p className={styles.description}>{project.description}</p>

        <div className={styles.techList}>
          {project.tech.map((t, i) => (
            <span key={i} className={styles.techItem}>{t}</span>
          ))}
        </div>

        <details className={styles.featuresList}>
          <summary className={styles.featuresTitle}>{project.featuresTitle}</summary>
          <ul>
            {project.features.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </details>

        <div className={styles.buttons}>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.demoBtn}
            >
              <FaExternalLinkAlt size={12} /> Demo
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.githubBtn}
            >
              <FaGithub size={14} /> GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
