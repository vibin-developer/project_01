const express = require('express');
const ejs = require('ejs');
const path = require('path');

const app = express();

app.use(express.urlencoded({extend: true})); // This is required for form submissions

app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, 'public')));

// Define a route for the homepage
app.get('/',(req,res) => {
  res.render('index',{ title: 'Home Page'});
});

const userData = {
  name: 'Athira',
  age: 22,
  city: 'New York'
}

app.get('/profilePage',(req,res) => {
  res.render('profile',{ title: 'Profile Page', userData});
});

app.get('/contact',(req,res) => {
  res.render('contact',{title: 'Contact Page'});
});

app.get('/about',(req,res) => {
  res.render('about',{title: 'About Page'})
});

app.get('/login',(req,res) => {
  res.render('login');
});

app.post('/login', (req, res) => {
  // Destructure from data req.body
  console.log(req.body);

  const { name, age, city } = req.body;

  if (!name || !age || !city) {
    return res.status(400).send('Missing required fields');
  }

  console.log(`Name: ${name}, Age: ${age}, City: ${city}`);

  // Send a response after from submission
  res.send(`From submitted! Recived data: Name: ${name}, Age: ${age}, City: ${city}`);

});

app.listen(3000, () => {
  console.log('Server listening on port 3000');
});