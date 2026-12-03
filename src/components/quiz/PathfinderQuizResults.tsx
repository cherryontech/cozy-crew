import { useEffect, useState } from 'react'
import Button from '../Button'
import {
    QUIZ_RESULTS_KEY,
    buildPathfinderResults,
    readQuizAnswers,
    type ExternalResource,
    type PathfinderResults,
} from '../../data/pathfinderResults'

const SAVED_RESOURCES_KEY = 'pathfinder-saved-resources'

function ArrowRightIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M5 12h14" />
            <path d="M13 6l6 6-6 6" />
        </svg>
    )
}

function ExternalIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M14 5h5v5" />
            <path d="M19 5l-9 9" />
            <path d="M17 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h5" />
        </svg>
    )
}

function readSavedResources() {
    if (typeof localStorage === 'undefined') return []

    try {
        const raw = localStorage.getItem(SAVED_RESOURCES_KEY)
        const parsed = raw ? JSON.parse(raw) : []
        return Array.isArray(parsed)
            ? parsed.filter((item) => typeof item === 'string')
            : []
    } catch {
        return []
    }
}

function StatusText({ status }: { status: string }) {
    const [lead, ...rest] = status.split(' · ')

    if (rest.length === 0) {
        return (
            <p className="mt-1 font-sans text-sm leading-relaxed text-[#4a453f]">
                {status}
            </p>
        )
    }

    return (
        <p className="mt-1 font-sans text-sm leading-relaxed text-[#4a453f]">
            {lead}
            <span aria-hidden="true"> · </span>
            <span className="sr-only">, </span>
            {rest.join(', ')}
        </p>
    )
}

const resourceFacts = [
    ['Source', 'source'],
    ['Format', 'format'],
    ['Time', 'time'],
    ['Price', 'price'],
    ['Level', 'level'],
] as const

function ResourceCard({
    resource,
    field,
    saved,
    onToggleSaved,
}: {
    resource: ExternalResource
    field: string
    saved: boolean
    onToggleSaved: (href: string) => void
}) {
    return (
        <li className="flex h-full flex-col rounded-[1.25rem] border border-[#e4ddd8] bg-white p-6">
            <p className="font-sans text-xs font-semibold tracking-[0.08em] text-[#4a453f] uppercase">
                {field}
            </p>
            <h3 className="mt-3 font-serif text-xl leading-snug font-bold text-[#171719]">
                {resource.title}
            </h3>
            <p className="mt-2 font-sans text-[0.95rem] leading-relaxed text-[#3f3c3a]">
                {resource.description}
            </p>
            <dl className="mt-4 border-t border-[#e4ddd8] pt-3 font-sans text-sm">
                {resourceFacts.map(([label, key]) => (
                    <div
                        key={label}
                        className="flex items-baseline justify-between gap-4 py-1.5"
                    >
                        <dt className="text-[#3f3c3a]">{label}</dt>
                        <dd className="text-right text-[#171719]">
                            {resource[key]}
                        </dd>
                    </div>
                ))}
            </dl>
            <div className="mt-5 flex flex-col items-start gap-3">
                <a
                    href={resource.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-between gap-3 rounded-full border-2 border-[#b01668] px-4 py-2.5 text-left font-sans text-sm font-semibold text-[#b01668] hover:bg-[#fde7f1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171719] lg:w-fit lg:justify-start"
                >
                    <span className="min-w-0">
                        Explore {resource.title}
                        <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                    <ExternalIcon />
                </a>
                <button
                    type="button"
                    aria-pressed={saved}
                    onClick={() => onToggleSaved(resource.href)}
                    className="inline-flex items-center rounded-full border-2 border-[#171719] px-4 py-2 font-sans text-sm font-semibold text-[#171719] hover:bg-[#f4f0ed] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171719]"
                >
                    {saved ? 'Saved to My Progress' : 'Save to My Progress'}
                    <span className="sr-only">: {resource.title}</span>
                </button>
            </div>
        </li>
    )
}

export default function PathfinderQuizResults() {
    const [results, setResults] = useState<PathfinderResults | null>(null)
    const [missingQuiz, setMissingQuiz] = useState(false)
    const [savedResources, setSavedResources] = useState<string[]>([])

    useEffect(() => {
        const answers = readQuizAnswers()

        if (!answers) {
            setMissingQuiz(true)
            window.location.replace('/pathfinder-quiz')
            return
        }

        setResults(buildPathfinderResults(answers))
        setSavedResources(readSavedResources())
    }, [])

    function handleRetake() {
        const startOver = window.confirm(
            'Retaking the Pathfinder Quiz will replace your current learning path and reset its progress. Are you sure you want to start over?'
        )
        if (!startOver) return

        localStorage.removeItem(QUIZ_RESULTS_KEY)
        localStorage.removeItem(SAVED_RESOURCES_KEY)
        window.location.assign('/pathfinder-quiz')
    }

    function toggleSaved(href: string) {
        setSavedResources((current) => {
            const next = current.includes(href)
                ? current.filter((item) => item !== href)
                : [...current, href]
            localStorage.setItem(SAVED_RESOURCES_KEY, JSON.stringify(next))
            return next
        })
    }

    if (!results) {
        return (
            <p
                className="px-6 py-20 text-center font-sans text-base text-[#3f3c3a]"
                role="status"
            >
                {missingQuiz
                    ? 'Take the Pathfinder Quiz to view your results. Sending you to the quiz now.'
                    : 'Loading your quiz results.'}
            </p>
        )
    }

    return (
        <article
            aria-labelledby="results-heading"
            className="bg-[#faf9f8] px-5 py-10 min-[37.5rem]:px-8 min-[37.5rem]:py-12 lg:px-10 lg:py-14"
        >
            <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 min-[37.5rem]:max-w-6xl min-[37.5rem]:gap-8 lg:max-w-7xl">
                <header className="flex flex-col gap-4">
                    <p className="font-sans text-sm font-semibold tracking-[0.16em] text-[#b01668] uppercase">
                        Pathfinder Quiz Results
                    </p>
                    <h1
                        id="results-heading"
                        className="font-bold tracking-tight text-[#171719]"
                    >
                        {results.title}
                    </h1>
                    <p className="font-sans text-lg leading-relaxed text-[#3f3c3a]">
                        {results.summary}
                    </p>
                </header>

                <section
                    aria-labelledby="starting-point-heading"
                    className="rounded-[1.75rem] bg-[#efe6fb] px-6 py-6 min-[37.5rem]:px-8 min-[37.5rem]:py-7 lg:px-10 lg:py-8"
                >
                    <h2
                        id="starting-point-heading"
                        className="font-sans text-xs font-semibold tracking-[0.14em] text-[#b01668] uppercase"
                    >
                        Your starting point
                    </h2>
                    <p className="mt-4 flex flex-wrap items-baseline gap-x-3 font-sans text-lg leading-snug font-bold text-[#171719] min-[37.5rem]:text-xl">
                        <span>{results.career}</span>
                        <span aria-hidden="true">·</span>
                        <span className="sr-only">, </span>
                        <span>{results.skill}</span>
                        <span aria-hidden="true">·</span>
                        <span className="sr-only">, </span>
                        <span className="basis-full min-[37.5rem]:basis-auto">
                            {results.dailyTime}
                        </span>
                    </p>
                </section>

                <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
                    <section
                        aria-labelledby="recommended-lesson-heading"
                        className="h-full rounded-[1.5rem] border border-[#e4ddd8] bg-white px-6 py-7 shadow-[0_10px_30px_rgba(60,30,50,0.04)] min-[37.5rem]:px-8 min-[37.5rem]:py-8"
                    >
                        <p className="font-sans text-xs font-semibold tracking-[0.14em] text-[#b01668] uppercase">
                            Recommended for you
                        </p>
                        <p className="mt-4 font-sans text-sm font-semibold tracking-[0.08em] text-[#5c2d6e] uppercase">
                            {results.category}
                        </p>
                        <h2
                            id="recommended-lesson-heading"
                            className="mt-3 font-bold tracking-tight text-[#171719]"
                        >
                            {results.lessonTitle}
                        </h2>
                        <p className="mt-4 font-sans text-lg leading-relaxed text-[#3f3c3a]">
                            {results.lessonDescription}
                        </p>
                        <ul
                            aria-label="Lesson details"
                            className="mt-6 flex flex-wrap gap-2"
                        >
                            <li className="rounded-full bg-[#efe6fb] px-3 py-1.5 font-sans text-sm font-semibold text-[#5c2d6e]">
                                {results.lessonMinutes}
                            </li>
                            <li className="rounded-full bg-[#efe6fb] px-3 py-1.5 font-sans text-sm font-semibold text-[#5c2d6e]">
                                Micro-lesson
                            </li>
                        </ul>
                        <div className="mt-6">
                            <Button
                                href="#my-next-steps"
                                icon={<ArrowRightIcon />}
                                iconPosition="end"
                                className="bg-[#b01668] hover:bg-[#8e104f]"
                            >
                                Continue lesson
                                <span className="sr-only">
                                    : {results.lessonTitle}
                                </span>
                            </Button>
                        </div>
                    </section>

                    <section
                        id="my-next-steps"
                        aria-labelledby="next-steps-heading"
                        tabIndex={-1}
                        className="h-full scroll-mt-8 rounded-[1.5rem] border border-[#e4ddd8] bg-white px-6 shadow-[0_10px_30px_rgba(60,30,50,0.04)] focus:outline-2 focus:outline-offset-4 focus:outline-[#171719] min-[37.5rem]:px-8"
                    >
                        <h2
                            id="next-steps-heading"
                            className="border-b border-[#e4ddd8] py-5 font-serif text-[1.35rem] leading-snug font-bold text-[#171719]"
                        >
                            My next steps
                        </h2>
                        <ol>
                            {results.steps.map((step, index) => (
                                <li
                                    key={step.title}
                                    className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-3 border-b border-[#e4ddd8] py-5 last:border-b-0 min-[37.5rem]:grid-cols-[3.25rem_minmax(0,1fr)] min-[37.5rem]:gap-x-6 min-[37.5rem]:py-6"
                                >
                                    <span
                                        className="pt-0.5 font-sans text-sm font-semibold text-[#4a453f]"
                                        aria-hidden="true"
                                    >
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <div>
                                        <p className="font-sans text-base leading-relaxed text-[#171719]">
                                            {step.title}
                                        </p>
                                        <StatusText status={step.status} />
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </section>
                </div>

                <section
                    aria-labelledby="next-lesson-heading"
                    className="rounded-[1.5rem] border border-[#e4ddd8] bg-white px-6 py-7 shadow-[0_10px_30px_rgba(60,30,50,0.04)] min-[37.5rem]:px-8 min-[37.5rem]:py-8 lg:px-10 lg:py-9"
                >
                    <div className="grid grid-cols-1 min-[37.5rem]:grid-cols-[minmax(0,1fr)_auto] min-[37.5rem]:gap-x-8">
                        <p className="col-start-1 row-start-1 font-sans text-xs font-semibold tracking-[0.14em] text-[#b01668] uppercase">
                            Next lesson
                        </p>
                        <h2
                            id="next-lesson-heading"
                            className="col-start-1 row-start-2 mt-4 max-w-3xl font-bold tracking-tight text-[#171719]"
                        >
                            {results.nextLessonTitle}
                        </h2>
                        <p className="col-start-1 row-start-3 mt-4 max-w-3xl font-sans text-lg leading-relaxed text-[#3f3c3a] min-[37.5rem]:col-span-2">
                            {results.nextLessonDescription}
                        </p>
                        <p className="col-start-1 row-start-4 mt-6 w-fit rounded-full bg-[#fde7f1] px-3 py-1.5 font-sans text-sm font-semibold text-[#9b1858] min-[37.5rem]:col-start-2 min-[37.5rem]:row-start-2 min-[37.5rem]:mt-4 min-[37.5rem]:self-center">
                            {results.nextLessonMinutes}
                        </p>
                    </div>
                </section>

                <section aria-labelledby="resources-heading" className="pt-4">
                    <p className="font-sans text-sm font-semibold tracking-[0.14em] text-[#b01668] uppercase">
                        Recommended external resources
                    </p>
                    <h2
                        id="resources-heading"
                        className="mt-4 font-bold tracking-tight text-[#171719]"
                    >
                        Other resources for you
                    </h2>
                    <p className="mt-4 font-sans text-lg leading-relaxed text-[#3f3c3a]">
                        Learn more about your topic from these related resources
                        gathered from around the web. These external resources
                        will take you off our website and open in a new tab.
                    </p>
                    <ul className="mt-8 grid grid-cols-1 gap-4 min-[37.5rem]:grid-cols-2 lg:grid-cols-3">
                        {results.resources.map((resource) => (
                            <ResourceCard
                                key={resource.href}
                                resource={resource}
                                field={results.career}
                                saved={savedResources.includes(resource.href)}
                                onToggleSaved={toggleSaved}
                            />
                        ))}
                    </ul>
                    <div className="mt-8">
                        <Button
                            href="/resource-hub"
                            variant="secondary"
                            icon={<ArrowRightIcon />}
                            iconPosition="end"
                            className="max-w-full whitespace-normal"
                        >
                            View our full Resource Hub
                        </Button>
                    </div>
                </section>

                <div className="mt-4 flex flex-col gap-4 border-t border-[#e4ddd8] pt-8 min-[37.5rem]:mt-8 min-[37.5rem]:flex-row min-[37.5rem]:items-center min-[37.5rem]:justify-between">
                    <p className="max-w-xl font-sans text-base text-[#3f3c3a]">
                        Want recommendations for a different job or AI
                        experience level?
                    </p>
                    <Button
                        variant="secondary"
                        icon={<ArrowRightIcon />}
                        iconPosition="end"
                        className="max-w-full shrink-0 whitespace-normal"
                        onClick={handleRetake}
                        href=''
                    >
                        Retake our Pathfinder Quiz
                    </Button>
                </div>
            </div>
        </article>
    )
}
