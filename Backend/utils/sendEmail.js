import transporter from "../config/mailConfig.js";

const sendEmail = async (

to,

subject,

html

) => {

try{

await transporter.sendMail({

from:process.env.EMAIL_USER,

to,

subject,

html

});

console.log("Email Sent");

}

catch(error){

console.log(error);

}

};

export default sendEmail;