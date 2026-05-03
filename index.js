const express = require('express');
const app = express();
const port = 3000;
const bodyParser = require('body-parser');

// Middleware to parse JSON bodies
app.use(bodyParser.json()); 
app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.use(express.static('public'));
const Path = require('path');
app.use(express.static(Path.join(__dirname, 'public')));
const cookieParser = require('cookie-parser');
app.use(cookieParser());
const Jwt = require('jsonwebtoken');
const usermodel = require('./models/user');
const bcrypt = require('bcrypt'); 
const user = require('./models/user');
const { default: mongoose } = require('mongoose');
const connectToMongoDb = require('./config/db');
const Questions = require('./models/Question');
const multer = require('multer')
const fs = require('fs')
require('dotenv').config();


connectToMongoDb();

const upload = multer({ dest: "uploads/" }); // temporary folder for uploaded files


app.get('/', (req, res) => {
  res.sendFile(Path.join(__dirname,'views/landingpage.html'));
});
app.get('/login', (req, res) => {
  res.sendFile(Path.join(__dirname,'views/login.html'));
});
app.get('/Homepage', (req, res) => {  
  res.sendFile(Path.join(__dirname,'views/Homepage.html'));  

});

app.get('/signup', (req, res) => {
  res.sendFile(Path.join(__dirname,'views/Signup.html'));
});

app.get('/uploadQuestion',(req,res)=>{

  res.sendFile(Path.join(__dirname,'/views/QuestionUpload.html'))

});
app.get('/Liveexam',async (req,res) => {
  // const questions = await Questions.find({},{_id : 0, question : 1, options:1});
 

  res.sendFile(Path.join(__dirname,'views/Liveexam.html'))

});

app.get('/getQuestions',async(req,res)=>{
  const questions = await Questions.find({},{_id : 0,__v :0});
  //console.log(questions);
  res.json(questions);
});

app.post('/uploadQuestion',upload.single('questions'),(req,res)=>{
  fs.readFile(req.file.path,'utf-8',async(err,data)=>{
    if(err){
      return res.send("error");
    }
    const questions = JSON.parse(data);
    await Questions.insertMany(questions);
    res.send('Questions uploaded successfully!');

  });

});

app.post('/signup', async (req, res) => {
  try {
    const { name ,username, email, password, confirm_password } = req.body;
    if (password !== confirm_password) {
      return res.status(400).send("Passwords do not match");
    }
    let existingUser = await usermodel.findOne({ email });
    if (existingUser) {
      return res.status(400).send("Email already registered. Please login.");
    }
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    let createdUser = await usermodel.create({
      name :req.body.name,
      username,
      email,
      password: hash
    });

    let token = Jwt.sign({ email: createdUser.email }, "shhhhhhh");
    res.cookie("token", token);

    res.redirect('/login?message=Account created successfully, please log in');
  } catch (e) {
    console.error("Error creating user:", e.message);
    res.status(500).send("Internal Server Error");
  }
});


app.post('/login',async  (req, res) => {
  const { username, password } = req.body;

  let user = await usermodel.findOne({email : req.body.email});
  if(!user) return res.send("Email or passowd is Wrong");
  bcrypt.compare(req.body.password,user.password,function(err,result){
      if(result) {
          console.log(user.email);
          console.log(user.username);
          let token = Jwt.sign({email :user.email},"shhhhhhh");
          res.cookie("token",token);
          res.redirect('/Homepage');
      }
      else   res.send("Email or passowd is Wrong");
  })


});



app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});






