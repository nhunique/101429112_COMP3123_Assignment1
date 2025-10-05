const express = require('express');
const path = require('path');

const app = express();
const userRouter = require('./routes/user');

const { error } = require('console');



// Add User Router
app.use('/api/v1/user', userRouter);

/*
- Create new html file name home.html 
- add <h1> tag with message "Welcome to ExpressJs Tutorial"
- Return home.html page to client
*/
app.get('/home', (req,res) => {
  res.sendFile(path.join(__dirname, 'public/home.html'));
  //res.send('This is home router');
});
app.get('/error', (req, res, next) => {
  const err = new Error('Something went wrong!');
  next(err); // Pass the error to the error-handling middleware
});


/*
Add error handling middleware to handle below error
- Return 500 page with message "Server Error"
*/
app.use((err,req,res,next) => {
  res.status(500).send('<h1>Server Error</h1>');
  console.log(err.stack)
});

app.listen(process.env.port || 8081);

console.log('Web Server is listening at port '+ (process.env.port || 8081));