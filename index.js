const express = require('express')
const urlRoute = require('./routes/url')

const { connectToMongooseDB } = require('./connection')

// connect to db
connectToMongooseDB('mongodb://127.0.0.1:27017/shortUrl').then(() => {
    console.log('connected to mongoDB')
}).catch((error) => {
    console.log('error in connecting to mongoDB', error)
})

const app = express();
const PORT = 8001
app.use(express.urlencoded({extended:true}))
app.use(express.json())

app.use('/url', urlRoute)

app.listen(PORT, () => console.log('listing to port: ', PORT))

