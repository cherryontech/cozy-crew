import type { QuizQuestion } from '../../data/quizQuestions'

type QuestionStepProps = {
    question: QuizQuestion
    stepNumber: number
    total: number
    selected?: string
    onSelect: (value: string) => void
}

function optionId(questionId: string, option: string) {
    return `${questionId}-${option.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`
}

export default function QuestionStep({
    question,
    stepNumber,
    total,
    selected,
    onSelect,
}: QuestionStepProps) {
    return (
        <div>
            <p
                id="quiz-progress-label"
                className="font-sans text-[0.8125rem] leading-normal text-[#5c564f]"
            >
                Question {stepNumber} of {total}
            </p>
            <progress
                max={total}
                value={stepNumber}
                aria-labelledby="quiz-progress-label"
                className="mt-2 block h-1.5 w-full appearance-none overflow-hidden rounded-full border-0 bg-[#e6e1dc] [&::-moz-progress-bar]:bg-[#c81e74] [&::-webkit-progress-bar]:bg-[#e6e1dc] [&::-webkit-progress-value]:bg-[#c81e74]"
            />

            <fieldset
                aria-describedby={`${question.id}-description`}
                className="m-0 mt-6 min-w-0 border-0 p-0"
            >
                <legend className="mb-3 font-sans text-xs font-semibold tracking-[0.14em] text-[#c81e74] uppercase">
                    {question.eyebrow}
                </legend>
                <h2
                    id="quiz-step-heading"
                    tabIndex={-1}
                    className="font-serif text-[1.65rem] leading-tight font-bold text-[#171719] focus:outline-2 focus:outline-offset-4 focus:outline-[#c81e74] sm:text-[1.85rem]"
                >
                    {question.title}
                </h2>
                <p
                    id={`${question.id}-description`}
                    className="mt-3 font-sans text-[0.95rem] leading-relaxed text-[#3f3c3a]"
                >
                    {question.description}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {question.options.map((option) => {
                        const id = optionId(question.id, option)

                        return (
                            <label
                                key={option}
                                htmlFor={id}
                                className="flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border border-[#8f8882] bg-[#f7f5f3] px-4 py-3.5 font-sans text-[0.95rem] font-medium text-[#171719] hover:border-[#5e5854] has-[:checked]:border-[#c81e74] has-[:checked]:bg-[#fdf2f6] has-[:checked]:hover:border-[#a81258] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#c81e74]"
                            >
                                <input
                                    id={id}
                                    type="radio"
                                    name={question.id}
                                    value={option}
                                    checked={selected === option}
                                    onChange={() => onSelect(option)}
                                    className="size-5 shrink-0 appearance-none rounded-full border-2 border-[#5e5854] bg-white checked:border-[#c81e74] checked:bg-[radial-gradient(circle,#c81e74_0_5px,white_5.5px)] focus-visible:outline-none"
                                />
                                {option}
                            </label>
                        )
                    })}
                </div>
            </fieldset>
        </div>
    )
}
