const express = require('express');
const app = express();;
const port = 3000;

app.get('/', (req, res) => {
    res.send('Hello world')
})

app.get('/user', (req, res) => {
    res.send('Get Users')
})


app.post('/user', (req, res) => {
    res.send('Create User')
})



app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});