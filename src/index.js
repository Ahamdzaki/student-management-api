import app from "./app.js";
const port = process.env.PORT;

app.listen(port, () => {
    console.log(`the app is listening on ${port}`);
})
