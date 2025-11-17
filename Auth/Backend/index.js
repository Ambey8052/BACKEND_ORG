const express = require('express');
const mongoose = require ('mongoose'); //for the database
const cors = require ('cors');  //to connect the frontend to the database
const CustomerModel = require('./models/customer')

const app = express();
app.use(express.json()) // use to transfer the data from frontend to backend as json formate
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/testdb");

//mongodb://l27.0.0.1:27017/database_name  if the localhost is not worked use this local ip add 

app.post('/register', (req, res) => {
    CustomerModel.create(req.body)   //data coming from the frontend
    .then(customer => res.json(customer))
    .catch(err => res.json(err))
});

app.post('/login', (req, res) => {
    const { email, password } = req.body;

    CustomerModel.findOne({ email: email })
        .then(user => {
            if (!user) {
                return res.status(404).json({ message: "User not found" }); 
            }

            if (user.password !== password) {
                return res.status(400).json({ message: "Incorrect password" });
            }

            return res.json({ message: "Login successful", user });
        })
        .catch(err => res.json(err));
});

 
app.listen(3001, () => {  
    console.log("server is running")
}) 