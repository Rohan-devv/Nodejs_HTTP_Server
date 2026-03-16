// const express = require("express");

// const app = express();

// app.use(express.json());

// app.get("/menu", (req, res) =>
//   res.json({
//     items: ["thali", "biryani"],
//   }),
// );

// app.post("/order", myfun);

// const myfun = (req, res) => {

//     let order = req.body
    
//   res.status(200).json({
//     status: "received",
//     order: req.body,
//   });
// };  

//++++++++++++++++++++++++++++++++++++ MY code +++++++++++++++++++++++++++++++++++++++++++

const express = require('express')
const app = express()

app.use(express.json()) 

/*
2️⃣ What express.json() Already Did

Before your route executes, this middleware has already done:

req.on('data')
req.on('end')
collect chunks
JSON.parse()
attach result to req.body

3️⃣ So Your Route Receives This

Incoming request body:

{"item":"biryani"}

After middleware:

req.body = { item: "biryani" }

Then your route executes:

const data = req.body  

4️⃣ What res.json() Does

Now you send response:

res.status(200).json({
  status: "received",
  order: req.body
})

Internally Express does:

res.setHeader("Content-Type","application/json")
res.end(JSON.stringify(body))

So response becomes:

{
 "status": "received",
 "order": {
   "item": "biryani"
 }
}

IMP POINT :- req.body direct JS object milta hai because express.json() middleware already read the stream and parsed the JSON before your route executes.I

*/


app.get('/data', (req, res) => {
  res.json({items:["thali", "biryani"]})
})

app.post('/order', (req, res) => {
  const data = req.body  // yaha JS Object milega directly
  res.status(200).json({
   status: "received",
   order: req.body
  })
})


// req.body 
//  let data = ''
//    req.on('data', (chunk) => (data += chunk) )
     

//     // ab yaha data is like->    data = '{"item":"biryani"}'
