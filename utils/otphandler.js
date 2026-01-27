const otpModel = require("../models/otpModel");
const userModel = require("../models/userModel");



const generateotp = async(type, email ) => {

    const inputopt = Math.floor(Math.random()* 90000)
    const date = new Date() ;
   
    const otp = new otpModel({
     type, 
     email,
     otp : inputopt,
     expired_at: date.setMinutes(date.getMinutes() +2)
    });

    otp.save();
   // console.log("message: ", otp )

    const data = {  
      expired_at: otp.expired_at,
      email,
      type: otp.type 
    }   
    
   
    console.log("data:", data );
       
     return ({status : true , message: "succsess" , data, otp });
     
} 


const verifyOtp = async (type, email, otp) => {
  try {

    const exist = await otpModel
      .findOne({ type, email })
      .sort({ createdAt: -1 }); 
      
      console.log(exist);

    if (!exist) {
      return { status: false, message: "OTP not found" };
    }

    if (String(exist.otp).trim() !== otp) { 
      return { status: false, message: "Invalid otp" };
    }

    const now = new Date();

    if (exist.expired_at && exist.expired_at < now) {
      return { status: false, message: "otp expired" };
    }
    
    return { status: true, message: "otp verified" };
  } catch (error) {
    console.log("verifyOtp error:", error);
    return { status: false, message: "Something went wrong" };
  }

};





module.exports =  {
   generateotp,
    verifyOtp 
}   