import { useEffect, useRef, useState } from 'react'
import { questions, type QuizAnswers } from '../../data/quizQuestions'
import QuestionStep from './QuestionStep'
import ReviewStep from './ReviewStep'
import Button from '../Button'

function ArrowLeftIcon() {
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
            <path d="M19 12H5" />
            <path d="M11 18l-6-6 6-6" />
        </svg>
    )
}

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

export default function PathfinderQuiz() {
    const [step, setStep] = useState(0)
    const [answers, setAnswers] = useState<QuizAnswers>({})
    const skipInitialFocus = useRef(true)

    const isReview = step === questions.length
    const current = questions[step]
    const isLastQuestion = step === questions.length - 1
    const hasAnswer = current ? Boolean(answers[current.id]) : true

    useEffect(() => {
        if (skipInitialFocus.current) {
            skipInitialFocus.current = false
            return
        }

        document.getElementById('quiz-step-heading')?.focus()
    }, [step])

    function handleSelect(value: string) {
        setAnswers((prev) => ({ ...prev, [current.id]: value }))
    }

    function handleNext() {
        setStep(step + 1)
    }

    function handleBack() {
        if (step > 0) setStep(step - 1)
    }

    function handleEdit(index: number) {
        setStep(index)
    }

    function handleSubmit() {
        localStorage.setItem('pathfinder-answers', JSON.stringify(answers))
        window.location.href = '/pathfinder-quiz-results'
    }

    const nextLabel = isReview
        ? 'Get my learning suggestions'
        : isLastQuestion
          ? 'Review my answers'
          : 'Next'
    const nextAction = isReview ? handleSubmit : handleNext

    return (
        <section
            aria-labelledby="pathfinder-heading"
            className="min-h-full bg-[#f8f5f7] px-6 py-12 md:px-10 md:py-16 lg:py-20"
        >
            <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
                <div className="max-w-md lg:pt-6">
                    <p className="font-sans text-sm font-semibold tracking-[0.16em] text-[#c81e74] uppercase">
                        Pathfinder Quiz
                    </p>
                    <h1
                        id="pathfinder-heading"
                        className="mt-4 font-bold tracking-tight text-[#171719]"
                    >
                        Get AI lessons and resources for your field
                    </h1>
                    <p className="mt-6 font-sans text-lg leading-relaxed text-[#3f3c3a]">
                        Answer three quick questions. There's no need to make an
                        account with us.
                    </p>
                    <p className="mt-6 font-sans text-[0.95rem] leading-relaxed text-[#3f3c3a]">
                        Don't see your job listed here? Check out our Resource
                        Hub to explore other AI lessons from around the web.
                    </p>
                    <div className="mt-8">
                        <Button
                            href="/resource-hub"
                            variant="secondary"
                            icon={<ArrowRightIcon />}
                            iconPosition="end"
                            className=""
                        >
                            Go to Resource Hub
                        </Button>
                    </div>
                </div>

                <div className="rounded-[1.75rem] border border-[#efeae6] bg-white px-5 py-6 shadow-[0_16px_50px_rgba(60,30,50,0.06)] sm:px-8 sm:py-8">
                    {isReview ? (
                        <ReviewStep answers={answers} onEdit={handleEdit} />
                    ) : (
                        <QuestionStep
                            question={current}
                            stepNumber={step + 1}
                            total={questions.length}
                            selected={answers[current.id]}
                            onSelect={handleSelect}
                        />
                    )}

                    <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
                        <Button
                            variant="secondary"
                            onClick={handleBack}
                            disabled={step === 0}
                            icon={<ArrowLeftIcon />}
                            iconPosition="start"
                            className=""
                            href=""
                        >
                            Back
                        </Button>
                        <Button
                            onClick={nextAction}
                            disabled={!hasAnswer}
                            icon={<ArrowRightIcon />}
                            iconPosition="end"
                            className="bg-[#c81e74] whitespace-normal hover:bg-[#a81258] sm:whitespace-nowrap"
                            href=""
                        >
                            {nextLabel}
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}
