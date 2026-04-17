const express = require('express');
const app = express();
app.use(express.json());
const port = 3000;

app.get('/users', (req, res) => {
    res.send('Fetching all user');
});

//dynamic parameter
app.get('/users/:id',(req,res)=>{
    const id = req.params.id;
    res.send(`Fetching user with id ${id}`);
});

//post method create a new user
app.post('/users', (req, res) => {
    const newUser = req.body;
    res.status(201).json({ message: 'User created successfully', user: newUser });
})

//put method update a user
app.put('/users/:id', (req, res) => { 
    res.send(`Updating user with id ${req.params.id}`);
});

//delete method delete a user
app.delete('/users/:id', (req, res) => {
    res.send(`Deleting user with id ${req.params.id}`);
});


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});