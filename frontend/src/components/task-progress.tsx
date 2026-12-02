import { Progress } from '@/components/ui/progress'

type TaskProgressProps = {
  /** Tareas hechas, de todo el equipo, con independencia del filtro. */
  done: number
  /** Tareas hechas más las que siguen abiertas. */
  total: number
}

export function TaskProgress({ done, total }: TaskProgressProps) {
  // Sin tareas no hay porcentaje que dar: 0 de 0 no es «0 %», es «nada aún».
  const percent = total === 0 ? 0 : Math.round((done / total) * 100)

  return (
    <section
      className="bg-background mb-6 rounded-lg border p-4"
      aria-labelledby="task-progress-label"
    >
      <div className="mb-2 flex items-baseline justify-between gap-4 text-sm">
        <h3 id="task-progress-label" className="font-medium">
          Progreso del equipo
        </h3>
        <span className="text-muted-foreground">
          {total === 0
            ? 'Todavía no hay tareas'
            : `${done} de ${total} hechas · ${percent} %`}
        </span>
      </div>
      <Progress value={percent} aria-labelledby="task-progress-label" />
    </section>
  )
}
