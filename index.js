const express = require('express');
const app = express();

const PORT = 3000
const HOST = '127.0.0.1'

app.use(express.static('public/'))
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

const connection = require('./config/db')
const userSchema = require('./model/UserSchema');

app.get('/', (req, res) => {
    res.render('home.ejs')
})

app.post('/saveform', async (req, res) => {
    try {
        const result = new userSchema(req.body)
        await result.save()
        console.log('User Registered successfully')
        res.redirect('/view_userDetails')
    } catch (err) {
        console.log('Internal server error' + err);
    }
})

app.get('/view_userDetails', async (req, res) => {
    try {
        const result = await userSchema.find()
        console.log('User data fetch successfully');

        const obj = { data: result }
        res.render('view_userDetails.ejs', obj)

    } catch (err) {
        console.log("Internal Server Error" + err);

    }
})

app.get('/delete/:id', async (req, res) => {
    try {

        let id=req.params.id
        await userSchema.findByIdAndDelete(id)
        res.redirect('/view_userDetails')
        console.log("User deleted Successfully");

    } catch (err) {
        console.log("Internal Server Error" + err);
    }
})

app.get('/edit/:id', async(req, res)=>{
    try {
        let id  = req.params.id
        const result = await userSchema.findById(id)

        const obj = {data:result}
        res.render('edit.ejs', obj)
    } catch (err) {
         console.log("Internal Server Error" + err);
    }
})

app.post('/updateform/:id', async(req, res)=>{
    try {
        let id = req.params.id
        await userSchema.findByIdAndUpdate(id, req.body)

        console.log("User update successfully");
        
        res.redirect('/view_userDetails')
    } catch (err) {
        console.log("Internal Server Error" + err);
    }
})

app.listen(PORT, HOST, () => {
    console.log(`server is running on http://${HOST}:${PORT}`);

})