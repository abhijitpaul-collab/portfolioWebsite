import Link from '@/components/Link'
import pillarsData from '@/data/pillarsData'

export default function Hero() {
  return (
    <div className="space-y-6 pt-10 pb-14 sm:pt-16 sm:pb-16">
      <p className="text-primary-500 dark:text-primary-400 font-mono text-sm tracking-wide uppercase">
        Engineering Manager, Digital Commerce &amp; Platform Engineering &middot; T-Mobile USA
      </p>
      <h1 className="text-4xl leading-10 font-extrabold tracking-tight text-gray-900 sm:text-5xl sm:leading-none md:text-6xl dark:text-gray-100">
        Abhijit Paul
      </h1>
      <p className="max-w-3xl text-lg leading-8 text-gray-600 dark:text-gray-300">
        I write about agentic AI for software engineering, enterprise AI governance, and digital
        commerce transformation &mdash; grounded in 15+ years leading engineering delivery for
        large-scale commerce and self-service platforms used by millions of customers.
      </p>
      <div className="flex flex-wrap gap-4 pt-2">
        <Link
          href="/research"
          className="bg-primary-500 hover:bg-primary-600 rounded-md px-5 py-2.5 text-sm font-semibold text-white transition"
        >
          Explore Research Pillars
        </Link>
        <Link
          href="/blog"
          className="rounded-md border-2 border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-900 transition hover:border-gray-300 dark:border-gray-700 dark:text-gray-100 dark:hover:border-gray-600"
        >
          Read the Blog
        </Link>
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2">
        {pillarsData.map((pillar) => (
          <Link
            key={pillar.tag}
            href={`/tags/${pillar.tag}`}
            className="text-sm text-gray-500 transition hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
          >
            {pillar.title}
          </Link>
        ))}
      </div>
    </div>
  )
}
