const express = require("express");
const Router =  express.Router();

const Authcontroller = require("../contollers/Authcontroller");

Router.post("/login", Authcontroller.login);
Router.post("/register", Authcontroller.register);
Router.post("/verifyotp", Authcontroller.verifyotp);
Router.post("/forgot-password", Authcontroller.forgotPassword);
Router.post("/reset-password", Authcontroller.resetPassword);


module.exports = Authroutes = Router ;