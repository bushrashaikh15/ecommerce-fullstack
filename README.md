\## Full-Stack E-Commerce Application



A complete e-commerce platform built with Spring Boot and React.



\## Tech Stack



\### Backend

\- \*\*Spring Boot\*\* - Java framework for REST APIs

\- \*\*Spring Data JPA\*\* - Database operations

\- \*\*MySQL\*\* - Relational database

\- \*\*Maven\*\* - Dependency management



\### Frontend

\- \*\*React.js\*\* - UI library

\- \*\*React Router\*\* - Navigation

\- \*\*Axios\*\* - HTTP client

\- \*\*CSS3\*\* - Styling



\## Project Structure

ecommerce-fullstack/

├── backend/ # Spring Boot backend

│ ├── src/

│ │ ├── main/

│ │ │ ├── java/

│ │ │ │ └── com/bushra/springbootecommerce/

│ │ │ │ ├── model/ # Entity classes

│ │ │ │ ├── repository/ # JPA repositories

│ │ │ │ └── resource/ # REST controllers

│ │ │ └── resources/

│ │ │ └── application-example.properties

│ │ └── test/

│ └── pom.xml

│

├── ecommerce-frontend/ # React frontend

│ ├── src/

│ │ ├── components/ # Reusable components

│ │ ├── pages/ # Page components

│ │ ├── services/ # API services

│ │ ├── context/ # React context

│ │ └── routes/ # Routing configuration

│ ├── public/

│ ├── package.json

│ └── vite.config.js

│

└── README.md



text



\## Setup Instructions



\### Prerequisites

\- Java 17 or higher

\- Node.js 18 or higher

\- MySQL 8.0 or higher

\- Maven 3.8+



\### Backend Setup



1\. \*\*Create MySQL database\*\*

```sql

CREATE DATABASE ecommerce\_db;

Configure database credentials



Copy application-example.properties to application.properties



Update with your MySQL credentials:



properties

spring.datasource.url=jdbc:mysql://localhost:3306/ecommerce\_db

spring.datasource.username=root

spring.datasource.password=your\_password

Run the backend



bash

cd backend

mvn spring-boot:run

The backend will run on http://localhost:8080



Frontend Setup

Install dependencies



bash

cd ecommerce-frontend

npm install

Run the frontend



bash

npm start

The frontend will run on http://localhost:5173



Features

User Features

User registration \& login



Shopping cart management



Order placement \& tracking



Payment processing



Profile management



Admin Features

Dashboard analytics



Category management



Product management (CRUD)



Order management



User management



API Endpoints

Method	Endpoint	Description

POST	/api/auth/register	User registration

POST	/api/auth/login	User login

GET	/api/products	Get all products

POST	/api/products	Add new product

GET	/api/categories	Get all categories

POST	/api/orders	Create order

GET	/api/users	Get all users



