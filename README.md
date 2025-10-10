🧩 Employee & User Management API

A Node.js RESTful API built with Express and MongoDB (Mongoose) that manages users and employees.
Features include secure user authentication (with hashed passwords), employee CRUD operations, and validation using express-validator.


🚀 Getting Started

1️⃣ Clone the repository
git clone https://github.com/yourusername/employee-user-api.git
cd employee-user-api

2️⃣ Install dependencies
npm install

3️⃣ Create Environment Variables

Create a .env file in the root directory (same folder as index.js):

touch .env


Then open .env and add:

# Server Port
PORT=8081

# MongoDB connection string
DB_CONNECTION_STRING=mongodb+srv://admin:admin@cluster0.md0sx7e.mongodb.net/comp3123_assigment1?retryWrites=true&w=majority&appName=Cluster0




4️⃣ Run the server
Development mode (auto reload with nodemon)
npm run dev

Production mode
npm start


If successful, the server will start at:

http://localhost:8081/

🧠 Project Structure
├── models/
│   ├── user.js
│   └── employee.js
├── routes/
│   ├── user.js
│   └── employees.js
├── public/
│   └── home.html
├── index.js
├── .env
├── .gitignore
├── package.json
└── README.md
└── vercel.json

🧾 Available API Routes
👤 User Routes
Method	Endpoint	Description	Status
POST	/api/v1/user/signup	Create new user (password is hashed)	201
POST	/api/v1/user/login	Login using username/email + password	200
🧍 Employee Routes
Method	Endpoint	Description	Status
GET	/api/v1/emp/employees	Get all employees	200
POST	/api/v1/emp/employees	Create a new employee	201
GET	/api/v1/emp/employees/:eid	Get an employee by ID	200
PUT	/api/v1/emp/employees/:eid	Update an employee by ID	200
DELETE	/api/v1/emp/employees?eid=xxx	Delete employee by ID (query param)	204

🧰 Tech Stack

Node.js – JavaScript runtime

Express.js – Web framework

Mongoose – MongoDB ODM

bcrypt – Password hashing

express-validator – Request validation

dotenv – Manage environment variables

🔒 Security Notes

All passwords are hashed before saving using bcrypt.

Database credentials are securely stored in .env.

Do not log or expose sensitive user data in responses.

⚠️ Error Handling

Uses centralized Express error middleware.

Returns standard HTTP status codes (e.g., 400, 404, 500).

Logs errors to the console for debugging.