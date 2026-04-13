console.log('Hello, World!');

// import figlet from "figlet";

// async function doStuff() {
//   const text = await figlet.text("save me please!!");
//   console.log(text);
// }

// doStuff();

// const figlet = require('figlet');

// figlet("NONONONO 해!!", function (err, data) {
//   if (err) {
//     console.log("Something went wrong...");
//     console.dir(err);
//     return;
//   }
//   console.log(data);
// });

import express from 'express'
import cors from 'cors'
// var cors = require('cors')
const app = express()

app.use(cors())

// app.get('/', (req, res) => {
//   res.send('Hello World')
// })
app.get('/sound/:name', (req, res) => {
  const { name } = req.params
  if (name === "dog") {
    res.json({ sound: 'mung!' })
    } else if (name === "cat") {
    res.json({ sound: 'yaong!' })
    } else {
    res.json({ sound: 'xxxx' })
    }

})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})