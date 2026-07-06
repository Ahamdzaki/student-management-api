import sgMail from "@sendgrid/mail";
import dotenv from "dotenv";
dotenv.config();

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export const sendWelcomeEmail = (email, name) => {
  try {
    sgMail.send({
        to: email,
        from: "ahmadzakinaibi57@gmail.com",
        subject: "Thanks for joining in!",
        html: `<strong>Welcome to the app, ${name}. Let me know how you get along with the app.</strong>`,
    })
    console.log("Email sent successfully");
  } catch (e) {
    console.log(e);
  }
};

export const sendCancelationEmail = (email, name) => {
    try {
        sgMail.send({
            to: email,
            from: "ahmadzakinaibi57@gmail.com",
            subject: "Sorry to see you go!",
            text: `Goodbye, ${name}. I hope to see you back sometime soon.`,
        })
        console.log("Email sent successfully");
    } catch (e) {
        console.log(e);
    }
}
