BlogSpace – React Blog Application

A responsive Blog Application built using React.js and JSON Server. Users can create, view, edit, delete, and search blog posts.

Features

- Create new blog posts
- View complete blog details
- Edit existing blog posts
- Delete blog posts
- Search blogs by keyword
- Add blog title, author, category and content
- Add image and video URLs
- Maximum 1000-word content validation
- Loading indicator
- API error handling
- Empty blog state message
- Responsive user interface
- REST API integration using Axios

Technologies Used

- React.js
- JavaScript (ES6)
- HTML5
- CSS3
- Axios
- JSON Server
- Lucide React
- Vite

Installation & Setup

1. Clone the Repository

git clone YOUR_GITHUB_REPOSITORY_URL

2. Open Project Folder

cd blog-app

3. Install Dependencies

npm install

4. Start JSON Server

npx json-server db.json --port 5000

API URL:

http://localhost:5000/blogs

5. Start React Application

Open another terminal and run:

npm run dev

Open the local URL shown in the terminal.

Project Structure

blog-app/
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── api.js
│   └── main.jsx
├── db.json
├── package.json
└── README.md

Author

Sayan Sasmal

BCA Student

Project Type

React.js CRUD Assignment