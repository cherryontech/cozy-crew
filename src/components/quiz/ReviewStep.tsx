import { questions, type QuizAnswers } from '../../data/quizQuestions'
import Button from '../Button'

type ReviewStepProps = {
    answers: QuizAnswers
    onEdit: (index: number) => void
}

export default function ReviewStep({ answers, onEdit }: ReviewStepProps) {
    return (
        <section aria-labelledby="quiz-step-heading">
            <p className="font-sans text-xs font-semibold tracking-[0.14em] text-[#c81e74] uppercase">
                Review your answers
            </p>
            <h2
                id="quiz-step-heading"
                tabIndex={-1}
                className="mt-3 font-serif text-[1.65rem] leading-tight font-bold text-[#171719] focus:outline-2 focus:outline-offset-4 focus:outline-[#c81e74] sm:text-[1.85rem]"
            >
                Let's make sure this feels right
            </h2>
            <p className="mt-3 font-sans text-[0.95rem] leading-relaxed text-[#3f3c3a]">
                You can change any answer before we create your personalized
                suggestions.
            </p>

            <dl className="mt-8">
                {questions.map((question, index) => (
                    <div
                        key={question.id}
                        className="border-t border-[#e8e4df] py-5"
                    >
                        <dt className="font-sans text-xs font-semibold tracking-[0.08em] text-[#5c564f] uppercase">
                            {question.reviewLabel}
                        </dt>
                        <dd className="mt-2 flex items-center justify-between gap-4 font-sans font-semibold text-[#171719]">
                            <span>
                                {answers[question.id] ?? 'No answer selected'}
                            </span>
                            <Button
                                variant="link"
                                onClick={() => onEdit(index)}
                                aria-label={`Edit ${question.reviewLabel}`}
                                className="shrink-0 text-[#c81e74]"
                                href=''
                                icon={null}
                            >
                                Edit
                            </Button>
                        </dd>
                    </div>
                ))}
            </dl>
        </section>
    )
}
