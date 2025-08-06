import { Link } from 'react-router-dom';
import AnimatedLetters from '../AnimatedLetters';
import React, { useEffect, useState } from 'react';
import './index.scss';

const Home = () => {
    const [letterClass, setLetterClass] = useState('text-animate');

    const greetingArray = "Welcome to the".split("");
    const universityArray = "Mason Exam Scheduler".split(""); // Changed
    const jobArray = "Plan your finals with ease.".split("");

    useEffect(() => {
        const timer = setTimeout(() => {
            setLetterClass('text-animate-hover');
        }, 4000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="container home-page">
            <div className="text-zone">
                <h1>
                    <AnimatedLetters letterClass={letterClass} strArray={greetingArray} idx={10} />
                    <br />
                    <AnimatedLetters letterClass={letterClass} strArray={universityArray} idx={22} />
                    <br />
                    <AnimatedLetters letterClass={letterClass} strArray={jobArray} idx={32} />
                </h1>
                <h2> George Mason University / Final Exam Planning Tool </h2>
                <Link to="/courses" className='flat-button'>VIEW EXAMS</Link>
            </div>
        </div>
    );
}

export default Home;