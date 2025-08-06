import { useEffect } from 'react';
import axios from 'axios';

const DataHandling = ({ setAllExams, setCourses, setConnectionLost, setAllCourses }) => {

    useEffect(() => {
        const fetchExams = async () => {
            try {
                // This is the API call that is currently failing.
                const response = await axios.get('/api/v1/exams/all');
                setAllExams(response.data);
                const uniqueCourses = response.data.reduce((acc, current) => {
                    if (!acc.find(item => item.courseCode === current.courseCode && item.courseNumber === current.courseNumber)) {
                        acc.push(current);
                    }
                    return acc;
                }, []);
                setCourses(uniqueCourses);
                setAllCourses(uniqueCourses);
            } catch (error) {
                console.log(error);
                if (error.code === "ERR_NETWORK" || error.code === "ECONNREFUSED") {
                    setConnectionLost(true);
                }
            }
        };

        fetchExams();
    }, [setAllExams, setCourses, setConnectionLost, setAllCourses]);

    return null; // This component does not render anything
};

export default DataHandling;