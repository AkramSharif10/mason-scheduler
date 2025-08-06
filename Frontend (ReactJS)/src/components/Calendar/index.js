import React from 'react';
import './index.scss';

const Calendar = ({ filteredExams }) => {
  // This function will help group exams by date
  const groupExamsByDate = (exams) => {
    return exams.reduce((acc, exam) => {
      const date = exam.day || 'Date TBD';
      if (!acc[date]) {
        acc[date] = [];
      }
      acc[date].push(exam);
      return acc;
    }, {});
  };

  const groupedExams = groupExamsByDate(filteredExams);

  return (
    <div className='calendar-container-inner'>
      <div className='calendar-header'>
        <h2>Your Exam Schedule</h2>
      </div>
      <div className='calendar-body'>
        {filteredExams.length > 0 ? (
          Object.keys(groupedExams).map((date, index) => (
            <div key={index} className='date-group'>
              <h3>{date}</h3>
              {groupedExams[date].map((exam, examIndex) => (
                <div key={examIndex} className='exam-item'>
                  <h4>{exam.courseCode} {exam.courseNumber} - {exam.courseTitle}</h4>
                  <p>Time: {exam.time}</p>
                  <p>Location: {exam.building} {exam.room}</p>
                </div>
              ))}
            </div>
          ))
        ) : (
          <p className='no-exams'>
            No exams to display. Use the search bar to select courses and see your schedule.
          </p>
        )}
      </div>
    </div>
  );
};

export default Calendar;