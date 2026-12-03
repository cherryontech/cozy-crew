import '../styles/about.css';

import ImageAsset from './ImageAsset';
import Button from './Button';

import ProgressBar from './ProgressBar';

import hero_about_women_laptop from '../assets/promptful-assets/images/hero/hero-about-two-women-laptop.png';
import story_workshop from '../assets/promptful-assets/images/editorial/about-story-workshop.png';
import team_leila_morgan from '../assets/promptful-assets/images/team/team-leila-morgan.png';
import team_mai_tran from '../assets/promptful-assets/images/team/team-mai-tran.png';
import team_nia_okafor from '../assets/promptful-assets/images/team/team-nia-okafor.png';
import team_sofia_alvarez from '../assets/promptful-assets/images/team/team-sofia-alvarez.png';

interface LearningCardProps {
    tag: string;
    title: string;
    description: string;
}
interface ImpactCardProps {
    title: string;
    description: string;   
}
interface MemberInfoCardProps {
    image: SVGElement;
    name: string;
    description: string;
}

type Asset = string | { src: string }

export const assetSrc = (asset: Asset) =>
    typeof asset === 'string' ? asset : asset.src


const team_members = [
    {name: "Dr. Leila Morgan", image: team_leila_morgan, description: "Founder & CEO of Promptful"},
    {name: "Dr. Mai Train", image: team_mai_tran, description: "Community Lead"},
    {name: "Dr. Nia Okafor", image: team_nia_okafor, description: "Chief Learning Officer"},
    {name: "Dr. Sofia Alvarez", image: team_sofia_alvarez, description: "Head of Product"},
];

const learning_cards = [
    {tag: "1", title: "Start with your role", description: "We use your chosen career area to create lessons that matter in your field."},
    {tag: "2", title: "Learn in small steps", description: "Short lessons fit into the busy schedules of work, care, and life."},
    {tag: "3", title: "Grow with people", description: "Live workshops with peers and mentors turn isolated learning into shared confidence."},
    {tag: "4", title: "Connect with opportunity", description: "Learners can now use their new AI expertise."},
];

const impact_cards = [
    {title: "12.4k", description: "Learners in our many communities"},
    {title: "87%", description: "Use a skill within 30 days"},
    {title: "3.2×", description: "More job clarity"},
    {title: "91%", description: "Feel more confident about using AI"},
];

const AboutPage = () => {
    return (<>
        <section className="hero-section" aria-labelledby='home-title'>
            <div className='section-container'>
                <div className='left-container-hero'> 
                    <div className='tag-container'>
                        <label className='tag'>ABOUT</label>
                    </div>
                    <h1 className='home-title font-bold'>We are Promptful</h1>
                    <p className='text-body2'>We want to close the gap between potential and opportunity for women and queer people by encouraging them to use AI in their everyday work.</p>
                    <div className='button-container'>
                        <Button variant='primary' href='learning-path' icon={null}>Explore my learning path</Button>
                    </div>
                </div>
                <div className='image-container'>
                    <figure className='hero-figure'>
                        <ImageAsset asset={hero_about_women_laptop} alt="two women in professional attire smile as they look down at a laptop screen depicting a graph while the woman nearest to it is pointing at the graph" />
                        <figcaption className='hero-caption'>
                            The future of work should be shaped by more women and other people of underrepresented genders, not fewer.
                        </figcaption>
                    </figure>
                </div>
            </div>
        </section>
        <section className="mission-section" aria-labelledby='mission-title'>
            <div className='section-container'>
            <div className='tag-container'>
                    <label className='tag'>OUR MISSION</label>
            </div>
                <h2 className='mission-title font-bold'>We help women and other people of underrepresented genders build their AI skills.</h2>
            </div>
        </section>
        <section className="story-section" aria-labelledby='section-title'>
            <div className='section-container'>
                <label className='tag'>OUR STORY</label>
                <div className='image-container'>
                    <ImageAsset asset={story_workshop} alt="Women discussing learning paths at a Promptful workshop"/>
                </div>
                <div className="text-container">
                <h2 className='section-title font-bold'>Promptful was born after we had heard one recurring question: “Where do I start?”</h2>
                    <p className='text-body2 p-text'>We at Promptful found that many women and other people of underrepresented genders across healthcare, education, UX, strategy, and other fields felt the same concern. They knew AI would shape their work, but they did not trust it. Not all jobs provided AI training either, so many women and their peers also didn’t have time to take lessons outside work. They worried about the careers they had worked so hard to build.</p>
                    <p className='text-body2 p-text'>That’s why we created Promptful. Women and their peers need a place that cares about their learning and focuses on the person instead of the tool. With our lessons and communities close by for support, these women and their peers have a place to prepare themselves for their new future.</p>
                    <blockquote className='quote'><span className='quote-flourish' aria-hidden="true"/><div className='quote-text font-bold'><em>“Women and their peers need a place that cares about their learning and focuses on the person instead of the tool.”</em></div></blockquote>
                </div>
            </div>
        </section>
        <section className="problem-section" aria-labelledby='problem-title'>
            <div className='section-container'>
                <div className='left-container'>
                    <label className='tag'>THE PROBLEM WE’RE SOLVING</label>
                    <h2 className='problem-title font-bold'>The AI Career Gap</h2>
                    <p className='text-body2 p-text'>Talent is everywhere, but access to opportunity is not. Despite their job experience, women and their peers are underrepresented in both AI-based careers and AI-building jobs. They are also less likely to receive employer-sponsored upskilling in AI. Promptful fills the void and teaches women and their peers AI skills that prepare them to join those who shape the AI of tomorrow.</p>
                    <ul className="bullet-list">
                        <li className="bullet-point">
                            <span className="bullet-point-flourish" />
                            <div className="bullet-point-text text-body2 p-text">
                            Provided training often doesn’t relate to their jobs.
                            </div>
                        </li>

                        <li className="bullet-point">
                            <span className="bullet-point-flourish" />
                            <div className="bullet-point-text text-body2 p-text">
                            Having fewer AI skills makes it more difficult for women to be rewarded at work.
                            </div>
                        </li>

                        <li className="bullet-point">
                            <span className="bullet-point-flourish" />
                            <div className="bullet-point-text text-body2 p-text">
                            Learning alone makes persistence harder than it needs to be.
                            </div>
                        </li>
                        </ul>
                </div>
                <div className='right-container'>
                    <div className='progress-bar-container'>
                        <h3>The opportunity gap, in context:</h3>
                        <ProgressBar label='Women and their peers using AI tools at work' progressValue={59}/>
                        <ProgressBar label='Women and their peers represented in AI leadership' progressValue={28}/>
                    </div>
                </div>
            </div>
        </section>
        <section className="learning-section" aria-labelledby='learning-title'>
            <div className='section-container'>
                <label className='tag'>HOW WE WORK</label>
                <h2 className='learning-title font-bold'>Learning designed to increase momentum</h2>
                <p className='text-body3 p-text'>Promptful combines elements that traditional learning platforms leave separate.</p>
                <div className='learning-cards-list'>
                    {learning_cards.map(card => (
                        <LearningCard tag={card.tag} title={card.title} description={card.description}/>
                    ))}
                </div>
            </div>
        </section>
        <section className="values-section" aria-labelledby='values-title'>
            <div className='section-container'>
                <div className='value-top'>
                    <label className='tag'>OUR VALUES</label>
                    <h3 className='values-title font-bold'>Human possibility before technical novelty.</h3>
                    <p className='text-body3 p-text'>
                        Learners are the focus, not their initial AI skills.
                    </p>
                </div>
                <ul className='values-bottom-list'>
                    <li className='value-card'>
                        <h3 className='font-bold'>Relevant over generic</h3>
                        <p className='text-body3 p-text'>
                            Learners gain skills related to their work.
                        </p> 
                    </li>
                    <li className='value-card'>
                        <h3 className='font-bold'>Belonging by design</h3>
                        <p className='text-body3 p-text'>
                            Community and representation build confidence.
                        </p> 
                    </li>
                    <li className='value-card'>
                        <h3 className='font-bold'>Humanity over automation</h3>
                        <p className='text-body3 p-text'>
                            AI works alongside human judgment and never replaces it.
                        </p> 
                    </li>
                    <li className='value-card'>
                        <h3 className='font-bold'>Progress with evidence</h3>
                        <p className='text-body3 p-text'>
                            Completions and milestones mark the successes of our learners.
                        </p> 
                    </li>
                </ul>
            </div>
        </section>
        <section className="impact-section" aria-labelledby='impact-title'>
            <div className='section-container'>
                <label className='tag'>OUR IMPACT SO FAR</label>
                <h2 className='impact-title font-bold'>Skills you can use. Confidence you can see.</h2>
                <div className='impact-card-list'>
                    {impact_cards.map(card => (
                        <ImpactCard title={card.title} description={card.description}/>
                    ))}
                </div>
            </div>
        </section>
        <section className="teammember-section" aria-labelledby='teammember-title'>
            <div className='section-container'>
            <div className='text-container'>
                    <label className='tag'>THE PEOPLE BEHIND PROMPTFUL</label>
                    <h2 className='teammember-title font-bold'>Educators, technologists, and career counselors</h2>
                    <p className='text-body2 p-text'>We are a multidisciplinary team united by a belief that opportunity should grow alongside innovation.</p>
                </div>
                <div className='member-card-list'>
                    {team_members.map(member => (
                        <MemberInfoCard image={member.image} name={member.name} description={member.description}/>
                    ))}
                </div>
            </div>
        </section>
        <section className="quiz-section" aria-labelledby='quiz-title'>
            <div className='section-container'>
                <label className='tag'>YOU MATTER HERE</label>
                <h2 className='quiz-title font-bold'>You belong in what comes next</h2>
                <p className='text-body2 p-text'>Learn practical AI skills for the future and join our communities for support.</p>
                
                <div className='button-container'>
                    <Button variant='primary' href='/pathfinder-quiz' className='' icon={null}>Take our Pathfinder Quiz and start learning</Button>
                    <Button variant='secondary' href='/communities' className='' icon={null}>Learn about our Communities</Button>
                </div>
            </div>
        </section>
    </>);
}


const LearningCard = ({tag, title, description}: LearningCardProps) => {
    return (<div className='card learning-card'>
            <div className='tag'>{tag}</div>
            <div className='text-container'>
                <h3 className='font-bold'>{title}</h3>
                <p className='text-body3 p-text'>{description}</p>
            </div>
    </div>);
}

const ImpactCard = ({title, description}: ImpactCardProps) => {
    return (
            <div className='card impact-card'>
                <h2 className='title font-bold'>{title}</h2>
                <div className='description'>{description}</div>
            </div>
    );
}

const MemberInfoCard = ({image, name, description}: MemberInfoCardProps) => {
    return (<div className='member-info-card'>
        <div className='image-container'>
            <ImageAsset asset={image} width={300} alt=""/>
        </div>
        <div className='text-container'>
            <h3 className='font-bold'>{name}</h3>
            <p className='text-body3 p-text'>{description}</p>
        </div>
    </div>);
}

export default AboutPage;
