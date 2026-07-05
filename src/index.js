import { router as userRouter } from "./router/user.js";
import { router as taskRouter } from "./router/task.js";
import "./db/mongoose.js";
import { Task } from "./model/task.js";
import { User } from "./model/student.js";
import express from "express";
import multer from "multer";
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.use(userRouter);
app.use(taskRouter);

app.listen(port, () => {
  console.log(`the app is listening on ${port}`);
});





// // .use((req, res, next) => {
// // if(req.method === "GET") {
// //  res.status(500).send("GET Request is disabled")
// //  else {
// //  nexnext() // 
// // 

// app.use((req, res, next) => {
//   res.status(500).send("Site is currently down. Check back soon!");
// })

// const upload = multer({
//   dest: "images",
//   limits: {
//     fileSize: 500000 // Limits file size to 1MB
//   },
//   fileFilter(req, file, cb) {
//     // Fixed the regex to use | instead of /
//     if (!file.originalname.match(/\.(pdf)$/i)) {
//       return cb(new Error("Please upload a PDF file"));
//     }
    
//     // No error (undefined), go ahead and accept the file (true)
//     cb(undefined, true); 
//   }
// });

// app.post("/upload", upload.single("upload"), (req, res) => {
//   res.send();
// }, (error, req, res, next) => {
//   res.status(400).send({ error: error.message });
// });

// const main = async () =>{ 
//   // const task = await Task.findById("6a46685eb633412004700e4d");
//   // await task.populate("owner")
//   // console.log(task.owner);
//   const user = await User.findById("6a465f3126b806f0c0c59584");
//   await user.populate("tasks");
//   console.log(user.tasks);
// }

// main();