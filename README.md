# TaskFlow API

A RESTful Task Management API built using Node.js and Express.js.

## Features

* Create Tasks
* Read Tasks
* Update Tasks
* Delete Tasks
* Request Validation Middleware
* Global Error Handling
* Security Middleware (Helmet)
* Request Logging (Morgan)
* CORS Support

## API Endpoints

### Get All Tasks

GET /api/tasks

### Create Task

POST /api/tasks

Request Body:

{
"text": "Learn Express"
}

### Update Task

PUT /api/tasks/:id

Request Body:

{
"completed": true
}

### Delete Task

DELETE /api/tasks/:id

## Technologies Used

* Node.js
* Express.js
* Morgan
* Helmet
* CORS

## Installation

npm install

npm start

Server runs on:

http://localhost:5000

## Author

Abhay M Biju
