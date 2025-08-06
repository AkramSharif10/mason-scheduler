# Mason Exam Scheduler

This project is a comprehensive exam scheduler designed for students at George Mason University. It utilizes a PostgreSQL database to store all exam-related information, a Spring Boot application to create a RESTful API for the backend, and a ReactJS frontend for intuitive user interaction.

## Features

- **PostgreSQL Database:** Stores detailed information about exams, including dates, times, courses, and locations.
- **Spring Boot Backend:** Provides a robust RESTful API to manage exam data efficiently.
- **ReactJS Frontend:** A user-friendly interface for viewing and organizing exam information.

## Prerequisites

Before running this project locally, ensure you have the following installed:

- Java Development Kit (JDK) 17 or higher
- Node.js and npm (Node Package Manager)
- PostgreSQL database (Optional, can use the default H2 in-memory database)
- An IDE like IntelliJ IDEA, Eclipse, or VS Code

## Installation

### Backend Setup

1.  Clone this repository.
2.  Open the `Backend (SpringBoot)/exam-scheduler` directory in your preferred IDE.
3.  If using PostgreSQL, configure the `application.properties` file in the `src/main/resources` directory with your database credentials.
4.  Run the Spring Boot application.

### Frontend Setup

1.  Navigate to the `Frontend (ReactJS)` directory in your terminal.
2.  Run `npm install` to install the necessary dependencies.
3.  Run `npm start` to start the ReactJS application.

## Usage

- Access the frontend application via `http://localhost:3000`.
- The application will connect to the backend API to fetch and display exam data.

## Contributing

Contributions are welcome! If you'd like to enhance this project or report issues, please submit a pull request or open an issue.