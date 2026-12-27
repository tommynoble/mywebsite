import styles from "./project-backdrop.module.css"

export function ProjectBackdrop({ project, reverse = false }: { project: string; reverse?: boolean }) {
  return (
    <div className={styles.backdrop} data-backdrop="" aria-hidden="true">
      <div key={project} className={styles.wash} data-reverse={reverse} />
    </div>
  )
}
