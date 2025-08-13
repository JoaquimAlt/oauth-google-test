const express = require('express');
const passport = require('passport');
const session = require('express-session');

require("dotenv").config();

require('./auth/auth-google');

const app = express();
app.use(session({secret: 'cats'}));
app.use(passport.initialize());
app.use(passport.session());

app.listen(5000, ()=>{
    console.log("listenning at port: 5000");
});

function isLoggedIn(req, res, next){
    req.user ? next() : res.status(401).json({success: false, msg: "Usuario não logado"})
}

app.get("/", (req, res) => {
    res.send('<a href="/auth/google">Login com Google</a>')
});


app.get("/auth/google", 
    passport.authenticate('google', { scope: ['profile', 'email'] })
);

app.get("/auth/google/callback", 
    passport.authenticate('google',{
        successRedirect: '/protected',
        failureRedirect: '/'
    })
);

app.get("/protected", isLoggedIn, (req, res) => {
    res.json({succes: true, msg: `Bem vindo!`});
})