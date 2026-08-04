import experienceData from '@/data/experienceData'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Experience',
  description:
    '15+ years across software engineering, digital commerce, and engineering leadership.',
})

export default function Experience() {
  return (
    <>
      <div className="space-y-2 pt-6 pb-8 md:space-y-5">
        <h1 className="text-3xl leading-9 font-extrabold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14 dark:text-gray-100">
          Experience
        </h1>
        <p className="text-lg leading-7 text-gray-500 dark:text-gray-400">
          Over 15 years across software engineering, digital commerce, web platform architecture,
          quality engineering, and engineering leadership &mdash; spanning telecommunications,
          automotive, healthcare, banking, and enterprise automation.
        </p>
      </div>
      <div className="container py-12">
        <div className="space-y-16">
          {experienceData.map((entry) => (
            <div key={entry.company}>
              <h2 className="mb-6 text-2xl leading-8 font-bold tracking-tight text-gray-900 dark:text-gray-100">
                {entry.company}
              </h2>
              <div className="space-y-10 border-l-2 border-gray-200 pl-6 dark:border-gray-700">
                {entry.roles.map((role) => (
                  <div key={`${entry.company}-${role.role}-${role.period}`} className="relative">
                    <span className="border-primary-500 dark:border-primary-400 absolute top-1.5 -left-[1.72rem] h-3 w-3 rounded-full border-2 bg-white dark:bg-gray-950" />
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="text-lg leading-6 font-semibold text-gray-900 dark:text-gray-100">
                        {role.role}
                      </h3>
                      <span className="font-mono text-sm text-gray-500 dark:text-gray-400">
                        {role.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{role.org}</p>
                    <ul className="prose mt-3 max-w-none list-disc space-y-1 pl-5 text-gray-600 dark:text-gray-300">
                      {role.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
