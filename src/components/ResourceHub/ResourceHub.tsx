import '../../styles/resource-hub.css';
import Button from '../Button';
import { Select, Option } from '../FormControl'
import { useState } from 'react';
import { CareerAreaCards } from './data';

interface CareerAreaStats {
    source: string
    format: string
    time: string
    price: string
    level: string
}

interface CareerAreaCardData {
    tag: string
    title: string
    description: string
    btnLink: string
    buttonText: string
    stats: CareerAreaStats
}

interface CareerAreaCardProps {
    careerAreaData: CareerAreaCardData
}

const CareerAreaTypes = [
    {label: 'All Career Types', value: 'All Career Types'},
    {label: 'Healthcare', value: 'Healthcare'},
    {label: 'UX & Research', value: 'UX & Research'},
    {label: 'Product & Strategy', value: 'Product & Strategy'},
    {label: 'Education', value: 'Education'},
];

const CareerLevels = [
    {label: 'All Levels', value: 'All Levels'},
    {label: 'Beginner', value: 'Beginner'},
    {label: 'Intermediate', value: 'Intermediate'},
]
const ResourceHub = () => {
    const [selectedCareerType, setSelectedCareerType] = useState('All Career Types');
    const [selectedCareerLevel, setSelectedCareerLevel] = useState('All Levels');

    const filteredCareerCards = CareerAreaCards.filter(
        (card) =>
            (selectedCareerType === 'All Career Types' ||
                card.tag === selectedCareerType) &&
            (selectedCareerLevel === 'All Levels' ||
                card.stats.level === selectedCareerLevel)
    );

    const clearFilters = () => {
        setSelectedCareerType('All Career Types');
        setSelectedCareerLevel('All Levels');
    }
    
    return (<>
        <section className='rh-hero-section'>
            <div className="section-container">
                <div className='top-container'>
                    <label className="tag text-body3">RESOURCE HUB</label>
                    <h1 className='font-bold'>Discover other lessons from around the web</h1>
                    <div className='p-wrapper'>
                        <p className='text-body2 p-text'>Check out these Al lessons and resources from Al professionals outside Promptful. Compare each source, lesson format, learning time, course price, and skill level to choose the best resource for you before you commit. These external resources will take you out of our website and open in a new tab.</p>
                        <p className='text-body2 p-text'>Like a lesson but not ready to start? Save it to My Progress to begin later.</p>
                    </div>
                </div>                

                <div className='external-resources section-purple'>
                    <div className='section-container'>
                        <div className='tag-container'>
                            <label className="tag text-body3">BEFORE YOU GO</label>
                        </div>
                        <h3 className='title font-bold'>About external resource</h3>
                        <p className='description text-body2 p-text'>
                            The learning resources on this page are provided by third-party organizations. Opening their links will take you outside Promptful. Although we approve external sites by their relevance, keep in mind that each site maintains its own content, accessibility, privacy, and security practices.
                        </p>
                    </div>
                </div>
            </div>
        </section>
        <section className="rh-career-area-section">
            <div className="section-container">
                <div className='career-area-select'>
                    <Select label='Career area' value={selectedCareerType} onChange={(e) => setSelectedCareerType(e.target.value)}>
                        {CareerAreaTypes.map((option, index) => (
                            <Option value={option.value} label={option.label} key={index}/>
                        ))}
                    </Select>
                    <Select label='Level' value={selectedCareerLevel} onChange={(e) => setSelectedCareerLevel(e.target.value)}>
                        {CareerLevels.map((option, index) => (
                            <Option value={option.value} label={option.label} key={index}/>
                        ))}
                    </Select>
                    <button onClick={() => clearFilters()} className='clear-filter-btn'>Clear all filters</button>
                </div>
                <div className='filtered-cards-amount-container'><div className='filtered-cards-amount-text text-body3'>{filteredCareerCards.length} resources match your search</div></div>
                <div className='career-area-cards-container'>
                    {(filteredCareerCards.length !== 0) ? filteredCareerCards.map((card, index) => (
                        <CareerAreaCard careerAreaData={card} key={index}/>
                    )) : <ZeroCoursesElement clearFilters={() => clearFilters()}/>}
                </div>
            </div>
        </section>
        <section className="rh-feedback-section section-purple">
            <div className="section-container">
                <label className="tag text-body3">LEAVE US FEEDBACK</label>
                <h3 className='title font-bold'>Know a resource that you think we should add? See a broken or incorrect link?</h3>
                <p className='description text-body2 p-text'>Fill out the related form to let us know. We'll review the answers before deciding to add suggested resources or fix reported errors.</p>
                <div className='btn-list'>
                    <Button variant='secondary' className='rh-btn' icon={null} href='#'>Suggest a resource</Button>
                    <Button variant='secondary' className='rh-btn' icon={null} href='#'>Report an issue</Button>
                </div>
            </div>
        </section>
    </>);
}

const CareerAreaCard = ({ careerAreaData }: CareerAreaCardProps) => {
    const { tag, title, description, btnLink, buttonText, stats } = careerAreaData;
    const { source, format, time, price, level } = stats;

    return (<div className="career-area-card">
        <div className='header'>
            <div className="tag font-bold">{tag}</div>
            <div className='text-container'>
                <h3 className="title font-bold">{title}</h3>
                <p className="p-text description">{description}</p>
            </div>
        </div>
        <div className="stats">
            <div className="stat source t-body3"><div>Source:</div><div className=' font-bold'>{source}</div></div>
            <div className="stat format t-body3"><div>Format:</div><div className='font-bold'>{format}</div></div>
            <div className="stat time t-body3"><div>Time:</div><div className='font-bold'>{time}</div></div>
            <div className="stat price t-body3"><div>Price:</div><div className='font-bold'>{price}</div></div>
            <div className="stat level t-body3"><div>Level:</div><div className='font-bold'>{level}</div></div>
        </div>
        <div className='btn-list'>
            <Button variant='secondary' target='_blank' className='career-area-card-btn resource-link-btn' icon={null} href={`${btnLink}`}><span className='btn-text'>{buttonText}</span></Button>
            <Button variant='secondary' className='career-area-card-btn' icon={null} href="#"><span className='btn-text'>Save to My Progress</span></Button>
        </div>
    </div>);
}

const ZeroCoursesElement = ({clearFilters}) => {
    console.log(`typeof clearFilters: ${clearFilters}`)
    return (
        <div className='zero-courses-element'>
            <h2 className='font-bold'>No resources match those filters</h2>
            <div className='text-body2'>Clear the filters to see the full curated library.</div>
            <Button variant='primary' className='career-area-card-btn' icon={null} href="#" onClick={() => clearFilters()}>Clear filters</Button>
        </div>
    );
}

export default ResourceHub;
