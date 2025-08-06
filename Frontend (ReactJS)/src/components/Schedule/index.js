import React, { useState, useEffect } from 'react';
import AnimatedLetters from '../AnimatedLetters';
import './index.scss';

const Schedule = () => {
    const [letterClass, setLetterClass] = useState('text-animate');

    useEffect(() => {
        const timer = setTimeout(() => {
            setLetterClass('text-animate-hover');
        }, 3000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="container schedule-page">
            <div className="text-zone">
                <h1>
                    <AnimatedLetters
                        letterClass={letterClass}
                        strArray={'Exam Calendar'.split('')}
                        idx={15}
                    />
                </h1>
                <p>
                    Your exam schedule will appear here once you select your courses.
                </p>
            </div>

            {/* A simple placeholder for where the calendar will go */}
            <div className="calendar-placeholder">
                <p>(Calendar View)</p>
            </div>
        </div>
    );
};

export default Schedule;