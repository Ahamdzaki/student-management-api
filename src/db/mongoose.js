import mongoose from "mongoose";

mongoose.connect(process.env.MONGODB_URL).then(() => {
    console.log("You are connected to database Successfully");
  }).catch((e) => {
    console.log("Connection to database failed", e);
  });
