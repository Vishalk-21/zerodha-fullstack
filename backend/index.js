require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const session = require("express-session");
const flash = require("connect-flash");

const PORT = process.env.PORT || 3003;
const url= process.env.MONGO_URL;
 const {HoldingModel}=require('./model/HoldingModel');
 const { WatchlistModel } = require('./model/WatchlistModel');
 const { PositionModel }  = require('./model/PositionModel');
 const { UserModel } = require('./model/UserModel');
 
 const passport = require('passport');
  const LocalStrategy = require('passport-local');
  


const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());


app.use(session({
    secret: "mySecretKey",         // 🔐 used to sign session ID cookie
    resave: false,                 // don’t save if nothing changed
    saveUninitialized: false,      // don’t create empty sessions
    cookie: {
      maxAge: 1000 * 60 * 60 *24
    }
  }));
app.use(flash());


app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(UserModel.authenticate()));
passport.serializeUser(UserModel.serializeUser());
passport.deserializeUser(UserModel.deserializeUser());

  
    app.get('/addPosition',async(req,res)=>{
      let tempPosition=[
  {
    product: "CNC",
    name: "EVEREADY",
    qty: 2,
    avg: 316.27,
    price: 312.35,
    net: "+0.58%",
    day: "-1.24%",
    isLoss: true,
  },
  {
    product: "CNC",
    name: "EVEREADY",
    qty: 2,
    avg: 316.27,
    price: 312.35,
    net: "+0.58%",
    day: "-1.24%",
    isLoss: true,
  },
];

       tempPosition.forEach((item) => {
        let newPosition=new PositionModel({
          product: item.product,
          name: item.name,
          qty: item.qty,
          avg: item.avg,
          price: item.price,
          net: item.net,
          day: item.day,
          isLoss: item.isLoss,
        });
        newPosition.save();
       });
        res.send("Positions added");
    })

 app.get('/addWatchlist',async(req,res)=>{
    let tempWatchlist=[
  {
    name: "INFY",
    price: 1555.45,
    percent: "-1.60%",
    isDown: true,
  },
  {
    name: "ONGC",
    price: 116.8,
    percent: "-0.09%",
    isDown: true,
  },
  {
    name: "TCS",
    price: 3194.8,
    percent: "-0.25%",
    isDown: true,
  },
  {
    name: "KPITTECH",
    price: 266.45,
    percent: "3.54%",
    isDown: false,
  },
  {
    name: "QUICKHEAL",
    price: 308.55,
    percent: "-0.15%",
    isDown: true,
  },
  {
    name: "WIPRO",
    price: 577.75,
    percent: "0.32%",
    isDown: false,
  },
  {
    name: "M&M",
    price: 779.8,
    percent: "-0.01%",
    isDown: true,
  },
  {
    name: "RELIANCE",
    price: 2112.4,
    percent: "1.44%",
    isDown: false,
  },
  {
    name: "HUL",
    price: 512.4,
    percent: "1.04%",
    isDown: false,
  },
];
      tempWatchlist.forEach((item)=>{
            let newWatchlist=new WatchlistModel({
                name: item.name,
                price: item.price,
                percent: item.percent,
                isDown: item.isDown,
            });
            newWatchlist.save();
        });
    
         res.send("Watchlist added");

});



app.get('/addHolding',async(req,res)=>{
    let tempHolding=[
  {
    name: "BHARTIARTL",
    qty: 2,
    avg: 538.05,
    price: 541.15,
    net: "+0.58%",
    day: "+2.99%",
  },
  {
    name: "HDFCBANK",
    qty: 2,
    avg: 1383.4,
    price: 1522.35,
    net: "+10.04%",
    day: "+0.11%",
  },
  {
    name: "HINDUNILVR",
    qty: 1,
    avg: 2335.85,
    price: 2417.4,
    net: "+3.49%",
    day: "+0.21%",
  },
  {
    name: "INFY",
    qty: 1,
    avg: 1350.5,
    price: 1555.45,
    net: "+15.18%",
    day: "-1.60%",
    isLoss: true,
  },
  {
    name: "ITC",
    qty: 5,
    avg: 202.0,
    price: 207.9,
    net: "+2.92%",
    day: "+0.80%",
  },
  {
    name: "KPITTECH",
    qty: 5,
    avg: 250.3,
    price: 266.45,
    net: "+6.45%",
    day: "+3.54%",
  },
  {
    name: "M&M",
    qty: 2,
    avg: 809.9,
    price: 779.8,
    net: "-3.72%",
    day: "-0.01%",
    isLoss: true,
  },
  {
    name: "RELIANCE",
    qty: 1,
    avg: 2193.7,
    price: 2112.4,
    net: "-3.71%",
    day: "+1.44%",
  },
  {
    name: "SBIN",
    qty: 4,
    avg: 324.35,
    price: 430.2,
    net: "+32.63%",
    day: "-0.34%",
    isLoss: true,
  },
  {
    name: "SGBMAY29",
    qty: 2,
    avg: 4727.0,
    price: 4719.0,
    net: "-0.17%",
    day: "+0.15%",
  },
  {
    name: "TATAPOWER",
    qty: 5,
    avg: 104.2,
    price: 124.15,
    net: "+19.15%",
    day: "-0.24%",
    isLoss: true,
  },
  {
    name: "TCS",
    qty: 1,
    avg: 3041.7,
    price: 3194.8,
    net: "+5.03%",
    day: "-0.25%",
    isLoss: true,
  },
  {
    name: "WIPRO",
    qty: 4,
    avg: 489.3,
    price: 577.75,
    net: "+18.08%",
    day: "+0.32%",
  },
];

        

        tempHolding.forEach((item)=>{
            let newholding=new HoldingModel({
                name:item.name,
                qty:item.qty,
                avg:item.avg,
                price:item.price,
                net:item.net,
                day:item.day,
                isLoss:item.isLoss
            });
            newholding.save();
        });
    
         res.send("Holdings added");
    });
         
       app.post('/signup',async(req,res)=>{
        const {username,email,password}=req.body;
        if (!username || !email || !password) {
          req.flash("error", "All fields are required");
          return res.redirect('/signup');
        }
        try {
        // console.log(req.body);
        const newUser=new UserModel({email,username});
       const RegisteredUser= await UserModel.register(newUser,password);
          
        req.flash("success","Registered Successfully");
        res.redirect('/signup');
        } catch (error) {
          console.log(error);
          req.flash("error", "Error registering user: " + error.message);
          res.redirect('/signup');
        }
       });

       app.post('/login', passport.authenticate('local',{failureRedirect:"/login",failureFlash:true}),
        (req, res) => {
          req.flash("success", "Logged in successfully");
          res.redirect('http://localhost:3001');
       })
     
     app.get('/allHoldings',async(req,res)=>{
        let holdings=await HoldingModel.find({});
        res.json(holdings);
     });

     app.get('/allPositions',async(req,res)=>{
        let positions=await PositionModel.find({});
        res.json(positions);
     });

     app.get('/allWatchlist',async(req,res)=>{
        let watchlist=await WatchlistModel.find({});
        res.json(watchlist);
     });

     app.get('/flash', (req, res) => {
       res.json({ messages: req.flash() });
     });





app.listen(PORT,()=>{
    console.log("Server is running on port 3003");
    mongoose.connect(url);
    console.log("MongoDB connected");
});
