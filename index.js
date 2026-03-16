// const http = require("http");

// const server = http.createServer((req, res) => {
//   if (req.method === "GET" && req.url === "/menu") {
//     res.writeHead(200, { "Content-Type": "application/json" });
//     res.end(JSON.stringify({ items: ["thali", "biryani"] }));
//   } else if (req.method === "POST" && req.url === "/order") {
//     let data = "";
//     req.on("data", (chunk) => (data += chunk));
//     req.on("end", () => {
//       const order = JSON.parse(data);
//       res.writeHead(200, { "Content-Type": "application/json" });
//       res.end(
//         JSON.stringify({
//           status: "received",
//           order,
//         }),
//       );
//     });
//   }
// });


const http = require('http')
const { json } = require('stream/consumers')

const server = http.createServer((req, res) => {
  if(req.method === 'GET' && req.url === '/menu'){
   res.writeHead(200, {"Content-Type": "application/json"})
   res.end(JSON.stringify({items: ["tahli", "biryani"]}))
  }

  else if(req.method === 'POST' && req.url === '/order'){
    let data = ''
    req.on('data', (chunk) => (data += chunk) )
     

    // ab yaha data is like->    data = '{"item":"biryani"}'
    req.on("end", () => {
      const order = JSON.parse(data) // JSON text → JS Object
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          status: "received",
          order // ye wahi data hai 
        }),
      )
    })
  }
})


// Objects cannot travel on network.
// They must become JSON text first.

//✅ One-line summary

// Express converts JavaScript objects to JSON because HTTP can only transmit text/bytes, and JSON is the universal text format for sending structured data.