const fs = require("fs");
const fsAsync = require("fs/promises");

// fs.writeFile("test.txt", "Hello World", (err) => {
//     if (err) {
//         console.log(err);
//         return;
//     }

//     console.log("File Created");
// });

// fs.rename("test.txt", "bhim.txt", (err) => {

//     if(err){
//         console.log(err);
//         return;
//     }

//     console.log("Renamed");l
// });

// fs.appendFile("test.txt", "\nNew Line", (err) => {

//     if(err){
//         console.log(err);
//         return;
//     }

//     console.log("Content Added");
// });

// fs.unlink("test.txt", (err) => {

//     if(err){
//         console.log(err);
//         return;
//     }

//     console.log("Deleted");
// });

// fs.mkdir("demo", (err) => {

//     if(err){
//         console.log(err);
//         return;
//     }

//     console.log("Folder Created");
// });

// fs.rmdir("demo", (err) => {

//     if(err){
//         console.log(err);
//         return;
//     }

//     console.log("Folder Removed");
// });

// fs.readdir("./node_modules", (err, files) => {

//     if(err){
//         console.log(err);
//         return;
//     }

//     console.log(files);
// });

// fs.access("test.txt", (err) => {
//     if (err) {
//         console.log("File does not exist");
//         return;
//     }

//     console.log("File exists");
// });

// let stats = fs.statSync("test.txt");

// console.log(stats);

// fs.stat("test.txt", (err, stats) => {
//     if (err) {
//         console.log("File does not exist");
//         return;
//     }
//     console.log(stats);

// });

// fs.copyFile("test.txt", "b.txt", (err) => {

//     if(err){
//         console.log(err);
//         return;
//     }

//     console.log("Copied");
// });

// async function read(){

//     try {

//         let data = await fsAsync.readFile("test.txt", "utf8")
//         console.log("yhg", data);

//     } catch (error) {

//     }
// }

// read()

// const stream = fs.createReadStream("test.txt", "utf8");

// stream.on("data", chunk => {
//     console.log(chunk);
// });

// let path = require("path")
// console.log(path.delimiter);
// console.log(__dirname);

// const os = require("os");

// console.log(os.constants);

// const EventEmitter = require("events");

// const emitter = new EventEmitter();

// emitter.on("order", () => {
//     console.log("Save Order");
// });

// emitter.on("order", () => {
//     console.log("Send Email");
// });

// emitter.on("greet", () => {
//     console.log("Generate Invoice");
// });

// emitter.emit("order");
// emitter.removeAllListeners("greet")
// console.log(Array.isArray(emitter.listeners("greet")));
// console.log(emitter.eventNames());

// const buffer = Buffer.from("Hello");
// const buffer = Buffer.alloc(12);

// console.log(buffer);
// buffer.write("HiA");
// console.log(buffer);
// const http = require("http");
// const path = require("path");
// console.log(path.join(__dirname, "favicon.ico"));
// const PORT = 3000;
// let server = http.createServer((req, res) => {
//     if (req.url === "/favicon.ico") {
//         // Read your local icon file and send it to the browser
//         fs.readFile(path.join(__dirname, "favicon.ico"), (err, data) => {
//             if (err) {
//                 res.writeHead(404);
//                 res.end();
//             } else {
//                 res.writeHead(200, { "Content-Type": "image/x-icon" });

//                 console.log(res.getHeaders());
//                 res.end(data);
//             }
//         });
//         return;
//     }

//     if (req.url === "/") {
//         res.end("<h1>Hello wild</h1>", () => {
//             console.log("object");

//             console.log(`Requested URL: ${req.url}`);
//         });
//         return;
//     }
// });

// server.listen(PORT, () => {
//     console.log(`Server is now listen http://localhost:${PORT}`);
// });

// const { exec, spawn, fork } = require("child_process");

// const child = spawn("node", ["math.js"]);

// child.stdout.on("data", data => {
//     console.log(data.toString());
// });

// const os = require("os");
// const cluster = require("cluster");

// console.log(os.cpus());

const crypto = require("crypto");

// const hash = crypto.createHash("sha256").update("this").digest("hex")
// const token = crypto.randomBytes(16).toString("hex");

// console.log(token);

// console.log(hash);

// const algorithm = "aes-256-cbc";

// const key = crypto.randomBytes(32);

// const iv = crypto.randomBytes(16);
// console.log(key);
// console.log(iv);

// const cipher = crypto.createCipheriv(
//     algorithm,
//     key,
//     iv
// );

// let encrypted = cipher.update(
//     "Hello",
//     "utf8",
//     "hex"
// );

// encrypted += cipher.final("hex");

// console.log(encrypted);

// const decipher = crypto.createDecipheriv(
//     algorithm,
//     key,
//     iv
// );

// let decrypted = decipher.update(
//     encrypted,
//     "hex",
//     "utf8"
// );

// decrypted += decipher.final("utf8");

// console.log(decrypted);

const express = require("express");
const path = require("path");
let app = express();
let PORT = 3000;

app.use(express.json());
app.set("view engine", "ejs");

// app.all("/secret", (req, res, next) => {
//     console.log("Accessing the secret section ...");
//     res.redirect("/form/123");
// });

// app.get("/user/:id", (req, res, next) => {
//     if (req.params.id === "0") {
//         return next();
//     }
//     res.send(`User ${req.params.id}`);
// });

// app.get("/user/:id", (req, res) => {
//     res.send("Special handler for user ID 0");
// });

// app.get(
//     "/example/:b",
//     (req, res, next) => {
//         console.log("the response will be sent by the next function ...");
//         if (req.params.b == "a") return next();
//         res.send("Special handler for example b");
//     },
//     (req, res) => {
//         res.send("Hello from A!");
//     },
// );

// const cb0 = function (req, res, next) {
//     console.log("CB0");
//     next();
// };

// const cb1 = function (req, res, next) {
//     console.log("CB1");
//     next();
// };

// const cb2 = function (req, res) {
//     res.send("Hello from C!");
// };

// app.get("/exampleee", [cb0, cb1, cb2]);

// app.route("/book")
//     .get((req, res) => {
//         res.send("Get a random book");
//     })
//     .post((req, res) => {
//         res.send("Add a book");
//     })
//     .put((req, res) => {
//         res.send("Update the book");
//     });
app.use(express.urlencoded({ extended: true }));

let users = [];

app.get("/", (req, res) => {
    res.send("welcomw");
});

app.get("/user", (req, res) => {
    res.render("home", { users });
});

app.get("/user/new", (req, res) => {
    res.render("new");
});

app.post("/user", (req, res) => {
    let { name, age } = req.body;
    users.push({ id: Date.now(), name, age });
    res.redirect("/user");
});

app.get("/user/:id/edit", (req, res) => {
    let user = users.find((user) => user.id == req.params.id);
    console.log(user);

    res.render("edit", { id: user.id, name: user.name, age: user.age });
});

app.post("/user/:id", (req, res) => {
    let index = users.findIndex((user) => user.id == req.params.id);
    let{name, age} = req.body
    users[index] = { id: req.params.id, age, name};

    res.redirect("/user");
});

app.get("/user/:id/delete", (req, res) => {
   let index = users.findIndex((user) => user.id == req.params.id);
    users.splice(index, 1)
    res.redirect("/user");
});

app.listen(PORT, () => {
    console.log(`app is listening now on http://localhost:${PORT}`);
});
