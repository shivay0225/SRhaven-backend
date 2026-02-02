const otpModel = require("../models/otpModel");


// const generateotp = async(type, email ) => {

//     const inputopt = Math.floor(100000 + Math.random() * 900000)
   
   
//     const otp = new otpModel({
//      type, 
//      email,
//      otp : inputopt,
//      expired_at: new Date(Date.now() + 2 * 60 * 1000)
//     });

//     otp.save();
//    // console.log("message: ", otp )

//     const data = {  
//       expired_at: otp.expired_at,
//       email,
//       type: otp.type 
//     }   
    
   
//     console.log("data:", data );
       
//      return ({status : true , message: "succsess" , data, otp });
     
// } 

const generateotp = async (type, email) => {
  try {
    // ✅ Delete old OTPs (important for resend)
    await otpModel.deleteMany({ email, type });

    // ✅ Generate 6-digit OTP
    const inputotp = Math.floor(100000 + Math.random() * 900000);

    // ✅ Save OTP
    const otpDoc = await otpModel.create({
      type,
      email,
      otp: inputotp,
      expired_at: new Date(Date.now() + 2 * 60 * 1000) // 2 minutes
    });

    // ✅ Send only safe data to frontend
    const data = {
      email,
      type,
      expired_at: otpDoc.expired_at
    };

    return {
      status: true,
      message: "OTP generated successfully",
      data,
      otp: inputotp   // ⚠ only for email sending (not frontend)
    };

  } catch (error) {
    console.log("generate otp error:", error);
    return {
      status: false,
      message: error.message
    };
  }
};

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