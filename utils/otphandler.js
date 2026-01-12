const otpModel = require("../models/otpModel");
const userModel = require("../models/userModel");


const generateotp = async(type, user_id) => {

    const inputopt = Math.floor(Math.random()* 90000)
    const date = new Date() ;
    const user = await userModel.findById(user_id)
    const otp = new otpModel({
     type, 
     user_id,
     otp : inputopt,
     expired_at: date.setMinutes(date.getMinutes() +2 )
    });
    
    const data = {
      email: user.email,
      expired_at: otp.expired_at,
      type: otp.type
    }
  
     return ({status : true , message: "succsess" , data, otp });

} 


const verifyOtp = async (type,user_id,otp) => {

const Exist = await  otpModel.findOne({type,user_id,otp});

if(!Exist){
  return {status: false , message:"Invalid otp"}
}

 const date = new Date();

    if(Exist && Exist?.expired_at < date){
        return {status : false , message:"otp expired"}
    }
             
     return {status: true , message : "otp verified"}

}  


module.exports =  {
   generateotp,
    verifyOtp 
}   