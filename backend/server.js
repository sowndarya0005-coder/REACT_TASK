const express=require('express');
const app = express();
const mongoose=require('mongoose');
const dotenv=require('dotenv');
const cors=require('cors')

// Load environment variables
dotenv.config();
app.use(cors());
// Middleware
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("Mongodb connected successfully")) 
.catch((err)=>console.log('Error connecting to MongoDB:',err))

// Import ROUTERS (not controllers!)
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

// Use ROUTERS
app.use('/auth', authRoutes);
app.use('/task', taskRoutes);
//app.use('/auth',require('./controllers/authControllers'))

//in package.json file ->script-> if it has "start:" use 'npm start' else if "dev" use 'npm run dev'.
//postman-used to check APIs after completing backend..after checks the backend apo with postman, we can connect it to frontend

// Test route
app.get('/api',(req,res)=>{
    res.send('hello from express');
})

app.post('/api',(req,res)=>{
const temp=req.body;
res.send(temp);
//res.send("Data received via POST request");
})



app.listen(4000,()=>{
    console.log('server running on port 4000');
})

//deploy link - https://react-task-erx4.onrender.com

/*
//initially js was browser language but with node js it can be used for backend as well(server side programming)
console.log("Hello from server.js");
//client side vs server side
//client side: runs on browser, interacts with user, manipulates DOM, limited access to system resources
//server side: runs on server, handles requests, manages databases, full access to system resources
// client request -> server processes request -> server sends response -> client receives response
//Node.js: runtime environment to run JavaScript on server side
//Express.js: web framework for Node.js to build web applications and APIs
// middleware: functions that process requests before they reach the final route handler
// request-middleware(it is inbuild in express)-response (cycle)

// i want to change that backend that has node for that use npm init -y
// if -y is not used manually have to fill the details 
// npm install express to install express 
// express is a library of node js that makes server creation easy and fast
// package.json file is the proof that npm init -y was used(node package manager)
// for frontend we use import but in node js we use require and for export we use module.exports
// if we use import and export then have to use type module in package.json

const express = require('express');
const app = express();
// if i create a server then have to listen to a port 
app.get('/', (req, res) => {
    // what is this / -> root route, how to access it -> localhost:3000/
    res.send("Hello from Express");
});
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
// req: request from client
// res: response from server
// app.get -> to handle get requests
// '/' -> root route
// res.send -> to send response to client

// node --watch backend/server.js to run the server with auto restart on changes
*/ 
