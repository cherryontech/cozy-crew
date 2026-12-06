import type { QuizAnswers } from './quizQuestions'

export const QUIZ_RESULTS_KEY = 'pathfinder-answers'

const careers = [
    'Healthcare',
    'UX & Research',
    'Product & Strategy',
    'Education',
] as const
const skills = ['Beginner', 'Learning', 'Intermediate', 'Advanced'] as const
const times = ['5 minutes', '10 minutes', '15 minutes', '30 minutes'] as const

export type CareerArea = (typeof careers)[number]
export type SkillLevel = (typeof skills)[number]
export type DailyTime = (typeof times)[number]

export type QuizResultAnswers = {
    career: CareerArea
    skill: SkillLevel
    time: DailyTime
}

export type ExternalResource = {
    title: string
    description: string
    source: string
    format: string
    time: string
    price: string
    level: string
    href: string
}

export type PathfinderResults = {
    title: string
    summary: string
    career: CareerArea
    skill: SkillLevel
    dailyTime: string
    category: string
    lessonTitle: string
    lessonDescription: string
    lessonMinutes: string
    steps: { title: string; status: string; available: boolean }[]
    nextLessonTitle: string
    nextLessonDescription: string
    nextLessonMinutes: string
    resources: ExternalResource[]
}

type CareerPath = {
    title: string
    workPhrase: string
    lessonTitle: string
    lessonDescription: string
    firstStep: string
    resources: ExternalResource[]
}

const careerPaths: Record<CareerArea, CareerPath> = {
    Healthcare: {
        title: 'AI for Healthcare',
        workPhrase: 'healthcare work',
        lessonTitle: 'Organizing Care Questions with AI',
        lessonDescription:
            'Use AI to organize recurring care questions while keeping source evidence, uncertainty, and your own clinical judgment visible.',
        firstStep: 'Learn about organizing care questions with AI.',
        resources: [
            {
                title: 'Ethics and governance of AI for health',
                description:
                    'Review guidance for using AI in health without replacing clinical judgment.',
                source: 'World Health Organization',
                format: 'Publication',
                time: '60 minutes',
                price: 'Free',
                level: 'Intermediate',
                href: 'https://www.who.int/publications/i/item/9789240029200',
            },
            {
                title: 'Artificial intelligence for health',
                description:
                    'See how public-health organizations describe current uses and limits of AI.',
                source: 'World Health Organization',
                format: 'Article',
                time: '15 minutes',
                price: 'Free',
                level: 'Beginner',
                href: 'https://www.who.int/health-topics/artificial-intelligence',
            },
            {
                title: 'AI in software as a medical device',
                description:
                    'Read how regulators describe AI used in medical software.',
                source: 'U.S. Food and Drug Administration',
                format: 'Article',
                time: '20 minutes',
                price: 'Free',
                level: 'Intermediate',
                href: 'https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-and-machine-learning-software-medical-device',
            },
            {
                title: 'Guidelines for Human-AI Interaction',
                description:
                    'Use tested guidelines to design understandable human-AI interactions.',
                source: 'Microsoft Research',
                format: 'Article',
                time: '25 minutes',
                price: 'Free',
                level: 'Intermediate',
                href: 'https://www.microsoft.com/en-us/research/project/guidelines-for-human-ai-interaction/',
            },
        ],
    },
    'UX & Research': {
        title: 'AI for UX & Research',
        workPhrase: 'UX & research work',
        lessonTitle: 'Organizing Research Themes with AI',
        lessonDescription:
            'Use AI to organize recurring needs while keeping source evidence, contradictions, and your own research judgment visible.',
        firstStep: 'Learn about organizing research themes with AI.',
        resources: [
            {
                title: 'Using AI for UX Work: Study Guide',
                description:
                    'Consider where AI can support UX work without replacing human judgment.',
                source: 'Nielsen Norman Group',
                format: 'Article',
                time: '15 minutes',
                price: 'Free',
                level: 'Intermediate',
                href: 'https://www.nngroup.com/articles/ai-work-study-guide/',
            },
            {
                title: 'People + AI Guidebook',
                description:
                    'Apply human-centered practices when designing AI-enabled products.',
                source: 'Google PAIR',
                format: 'Toolkit',
                time: '3 hours',
                price: 'Free',
                level: 'Intermediate',
                href: 'https://pair.withgoogle.com/guidebook',
            },
            {
                title: 'Guidelines for Human-AI Interaction',
                description:
                    'Use tested guidelines to design understandable human-AI interactions.',
                source: 'Microsoft Research',
                format: 'Article',
                time: '25 minutes',
                price: 'Free',
                level: 'Intermediate',
                href: 'https://www.microsoft.com/en-us/research/project/guidelines-for-human-ai-interaction/',
            },
            {
                title: 'ChatGPT Prompt Engineering for Developers',
                description:
                    'Learn reusable prompting patterns through short guided examples.',
                source: 'DeepLearning.AI',
                format: 'Video',
                time: '90 minutes',
                price: 'Free',
                level: 'Beginner',
                href: 'https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/',
            },
        ],
    },
    'Product & Strategy': {
        title: 'AI for Product & Strategy',
        workPhrase: 'product and strategy work',
        lessonTitle: 'Framing Product Decisions with AI',
        lessonDescription:
            'Use AI to frame recurring product decisions while keeping evidence, tradeoffs, and your own product judgment visible.',
        firstStep: 'Learn about framing product decisions with AI.',
        resources: [
            {
                title: 'People + AI Guidebook',
                description:
                    'Apply human-centered practices when designing AI-enabled products.',
                source: 'Google PAIR',
                format: 'Toolkit',
                time: '3 hours',
                price: 'Free',
                level: 'Intermediate',
                href: 'https://pair.withgoogle.com/guidebook',
            },
            {
                title: 'AI: First New UI Paradigm in 60 Years',
                description:
                    'Understand how AI changes the interface between people and products.',
                source: 'Nielsen Norman Group',
                format: 'Article',
                time: '12 minutes',
                price: 'Free',
                level: 'Intermediate',
                href: 'https://www.nngroup.com/articles/ai-paradigm/',
            },
            {
                title: 'Using AI for UX Work: Study Guide',
                description:
                    'Consider where AI can support product work without replacing human judgment.',
                source: 'Nielsen Norman Group',
                format: 'Article',
                time: '15 minutes',
                price: 'Free',
                level: 'Intermediate',
                href: 'https://www.nngroup.com/articles/ai-work-study-guide/',
            },
            {
                title: 'ChatGPT Prompt Engineering for Developers',
                description:
                    'Learn reusable prompting patterns through short guided examples.',
                source: 'DeepLearning.AI',
                format: 'Video',
                time: '90 minutes',
                price: 'Free',
                level: 'Beginner',
                href: 'https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/',
            },
        ],
    },
    Education: {
        title: 'AI for Education',
        workPhrase: 'education work',
        lessonTitle: 'Planning Learning Activities with AI',
        lessonDescription:
            'Use AI to plan recurring learning activities while keeping learner needs, source material, and your own teaching judgment visible.',
        firstStep: 'Learn about planning learning activities with AI.',
        resources: [
            {
                title: 'Artificial intelligence in education',
                description:
                    'Explore how schools can use AI while keeping teachers in charge of learning decisions.',
                source: 'UNESCO',
                format: 'Article',
                time: '20 minutes',
                price: 'Free',
                level: 'Beginner',
                href: 'https://www.unesco.org/en/digital-education/artificial-intelligence',
            },
            {
                title: 'Artificial intelligence in education',
                description:
                    'Find practical starting points for teaching with AI.',
                source: 'ISTE',
                format: 'Article',
                time: '15 minutes',
                price: 'Free',
                level: 'Beginner',
                href: 'https://iste.org/ai',
            },
            {
                title: 'ChatGPT Prompt Engineering for Developers',
                description:
                    'Learn reusable prompting patterns through short guided examples.',
                source: 'DeepLearning.AI',
                format: 'Video',
                time: '90 minutes',
                price: 'Free',
                level: 'Beginner',
                href: 'https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/',
            },
            {
                title: 'Guidelines for Human-AI Interaction',
                description:
                    'Use tested guidelines to design understandable human-AI interactions.',
                source: 'Microsoft Research',
                format: 'Article',
                time: '25 minutes',
                price: 'Free',
                level: 'Intermediate',
                href: 'https://www.microsoft.com/en-us/research/project/guidelines-for-human-ai-interaction/',
            },
        ],
    },
}

function isCareer(value: unknown): value is CareerArea {
    return typeof value === 'string' && careers.includes(value as CareerArea)
}

function isSkill(value: unknown): value is SkillLevel {
    return typeof value === 'string' && skills.includes(value as SkillLevel)
}

function isTime(value: unknown): value is DailyTime {
    return typeof value === 'string' && times.includes(value as DailyTime)
}

export function readQuizAnswers(): QuizResultAnswers | null {
    if (typeof localStorage === 'undefined') return null

    try {
        const raw = localStorage.getItem(QUIZ_RESULTS_KEY)
        if (!raw) return null

        const parsed = JSON.parse(raw) as QuizAnswers
        if (
            !isCareer(parsed.career) ||
            !isSkill(parsed.skill) ||
            !isTime(parsed.time)
        ) {
            return null
        }

        return {
            career: parsed.career,
            skill: parsed.skill,
            time: parsed.time,
        }
    } catch {
        return null
    }
}

export function buildPathfinderResults(
    answers: QuizResultAnswers
): PathfinderResults {
    const path = careerPaths[answers.career]
    const lessonMinutes = answers.time.replace(' minutes', ' min')

    return {
        title: path.title,
        summary: `This learning path fits your ${path.workPhrase}, your selected AI skill level (${answers.skill.toLowerCase()}), and the ${answers.time} you have available to learn each day.`,
        career: answers.career,
        skill: answers.skill,
        dailyTime: `${answers.time}/day`,
        category: path.title,
        lessonTitle: path.lessonTitle,
        lessonDescription: path.lessonDescription,
        lessonMinutes,
        steps: [
            {
                title: path.firstStep,
                status: 'Recommended now',
                available: true,
            },
            {
                title: 'Practice with a real-world example',
                status: 'Locked · Upcoming',
                available: false,
            },
            {
                title: 'Check AI outputs for bias and errors',
                status: 'Locked · Upcoming',
                available: false,
            },
            {
                title: 'Apply what you learned',
                status: 'Locked · Upcoming',
                available: false,
            },
        ],
        nextLessonTitle: 'Check AI Output for Assumptions and Missing Context',
        nextLessonDescription:
            'A short follow-up that builds directly on your first workflow and helps you use it responsibly.',
        nextLessonMinutes: '8 min',
        resources: path.resources,
    }
}
