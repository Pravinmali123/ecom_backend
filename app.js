var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const cors = require("cors");

const mongoose = require("mongoose")
mongoose.connect("mongodb+srv://pravinmali24899_db_user:Pravinmali123@cluster0.c5enqcs.mongodb.net/ecommerce?retryWrites=true&w=majority&appName=Cluster0")
.then(()=>{
  console.log("mongoose connected");
  
})
.catch((err)=>{
  console.log(err);
  
})

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var registerRouter = require("./routes/register")
var loginrouter = require("./routes/login")
var productrouter = require("./routes/product")
var cartrouter = require("./routes/cart")
var orderrouter = require("./routes/order")
var catrouter = require("./routes/cat")
var bayrouter = require("./routes/bay")

var app = express();


// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(cors());
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
// app.use(express.static(path.join(__dirname, 'public')));

app.use('/images', express.static(path.join(__dirname, 'public/images')));          

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/register', registerRouter);
app.use("/login", loginrouter)
app.use("/product", productrouter)
app.use("/cart", cartrouter)
app.use("/order", orderrouter)
app.use("/cat", catrouter)
app.use("/bay", bayrouter)

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
