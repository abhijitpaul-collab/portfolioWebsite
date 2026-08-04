import Link from '@/components/Link'
import pillarsData from '@/data/pillarsData'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Research',
  description:
    'Ten research pillars spanning agentic AI, enterprise governance, and digital commerce.',
})

export default function Research() {
  return (
    <>
      <div className="space-y-2 pt-6 pb-8 md:space-y-5">
        <h1 className="text-3xl leading-9 font-extrabold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14 dark:text-gray-100">
          Research Pillars
        </h1>
        <p className="text-lg leading-7 text-gray-500 dark:text-gray-400">
          Ten areas I write and publish on regularly, at the intersection of agentic AI, enterprise
          engineering governance, and digital commerce. Select a pillar to read every article tagged
          to it.
        </p>
      </div>
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {pillarsData.map((pillar, i) => (
            <Link
              key={pillar.tag}
              href={`/tags/${pillar.tag}`}
              aria-label={`Read articles on ${pillar.title}`}
              className="group hover:border-primary-500 dark:hover:border-primary-400 block h-full rounded-md border-2 border-gray-200/60 p-6 transition dark:border-gray-700/60"
            >
              <div className="text-primary-500 dark:text-primary-400 mb-2 font-mono text-sm">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h2 className="group-hover:text-primary-500 dark:group-hover:text-primary-400 mb-2 text-xl leading-7 font-bold tracking-tight text-gray-900 dark:text-gray-100">
                {pillar.title}
              </h2>
              <p className="prose max-w-none text-gray-500 dark:text-gray-400">
                {pillar.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
