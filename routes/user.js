const express = require('express');
const routerUser = express.Router

const path = require('path');
const fs = require('fs');
const filePath = path.join(__dirname, '../user.json'); 

//Add middleware
routerUser.use(express.json());
routerUser.use(express.json());

/*
- Return all details from user.json file to client as JSON format
*/
routerUser.get('/profile', (req,res) => {
    fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading user.json:', err);
    }

    const user = JSON.parse(data);
    res.json(user);
    });
});



/*
- Modify /login router to accept username and password as JSON body parameter
- Read data from user.json file
- If username and  passsword is valid then send resonse as below 
    {
        status: true,
        message: "User Is valid"
    }
- If username is invalid then send response as below 
    {
        status: false,
        message: "User Name is invalid"
    }
- If passsword is invalid then send response as below 
    {
        status: false,
        message: "Password is invalid"
    }
*/
routerUser.post('/login', (req,res) => {
const { username, password } = req.body;

  // Read user data from file
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      console.error(err);
      return res.status(500).send({ status: false, message: 'Server Error' });
    }

    const user = JSON.parse(data);

    // Validate username
    if (username !== user.username) {
      return res.json({
        status: false,
        message: 'User Name is invalid'
      });
    }

    // Validate password
    if (password !== user.password) {
      return res.json({
        status: false,
        message: 'Password is invalid'
      });
    }

    // If both are valid
    res.json({
      status: true,
      message: 'User Is valid'
    });
  });
});

/*
- Modify /logout route to accept username as parameter and display message
    in HTML format like <b>${username} successfully logout.<b>
*/
routerUser.get('/logout/:username', (req, res) => {
  const { username } = req.params; 
  res.send(`<b>${username} successfully logout.</b>`);
});

module.exports = routerUser;