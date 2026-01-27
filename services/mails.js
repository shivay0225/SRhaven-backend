const nodemailer =  require("nodemailer")

const transporter = nodemailer.createTransport({


  host:"smtp-relay.brevo.com",
  port: 587,
  secure: false ,

  auth : {
   user : "9c7578001@smtp-brevo.com",
   pass : "xsmtpsib-619bf92e6aba532575ea2c9434a474f0b519839c1b78c7496626d644559a1e5f-MhuT1opF9M4YEmIv"

  }
})

const Sendmail = async (toemail, subject, message)  => {
try {
  
const info = await transporter.sendMail({

   from : `"srheaven" <shivanshurathore9c35@gmail.com>`,
   to: toemail,
   subject:subject,
   html: message

})

console.log("message sent:" ,info.messageId)


} catch (error) {
  console.log(error);
}

}


module.exports = {
  Sendmail
}