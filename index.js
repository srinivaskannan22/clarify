import express from 'express';
import User  from './models/model.js'


const app = express();
app.use(express.urlencoded({ extended: true })); // Parse HTML form data
app.use(express.json());
app.use(express.static("public"));

app.set('view engine', 'pug');


app.get('/login', async(req, res) => {

    const users = await User.findAll();
    console.log('srinivas');
    console.log(users.map(user => user.name));

    await res.render('index2', { title: "Clarify" });
});


app.post('/submit',async (req,res)=>{
    console.log('hi')
    res.send('Form submitted!');
})

const PORT = process.env.PORT || 8000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on http://0.0.0.0:${PORT}`);
});
