import './index.scss'
import MultiSelect from '../MultiSelect'
import { useState } from 'react'

const Search = ({ courses, allExams, setFilteredExams, allCourses }) => {

    const [selectedCourses, setSelectedCourses] = useState([]);

    const handleCourseSelection = (selected) => {
        setSelectedCourses(selected);
        const filtered = allExams.filter(exam =>
            selected.some(course =>
                // compare the course code and number of the selected course with the exam's course code and number
                `${course.value.split(' ')[0].trim()} ${course.value.split(' ')[1].trim()}` === `${exam.courseCode.trim()} ${exam.courseNumber.trim()}`
            )
        );
        setFilteredExams(filtered);
    };

    const options = allCourses.map(course => ({
        value: `${course.courseCode} ${course.courseNumber}`,
        label: `${course.courseCode} ${course.courseNumber} - ${course.courseTitle}`
    }));


  return (
    <div>
      <MultiSelect
        options={options}
        value={selectedCourses}
        onChange={handleCourseSelection}
        isMulti
        placeholder="Type to search for courses..."
      />
    </div>
  )
}

export default Search