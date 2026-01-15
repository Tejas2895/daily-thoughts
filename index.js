const express=require("express");
const app=express();
// const port=8080;
const port=process.env.PORT||8080;
const path=require("path");
const { v4: uuidv4 } = require('uuid');
const methodOverride =require("method-override");
const fs = require("fs");

app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
const DATA_FILE = "./data/posts.json";

let posts = [];

if (fs.existsSync(DATA_FILE)) {
    posts = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
}

function savePosts() {
    fs.writeFileSync(DATA_FILE, JSON.stringify(posts, null, 2));
}

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"views")));

app.use(express.static(path.join(__dirname,"public")));

// let posts=[
//     {   id:uuidv4(),
//         username:"TejasTulaskar",
//         content:"I love coding"
//     },
//     {    id:uuidv4(),
//         username:"NehaSharma",
//         content:"Hard work is important to achive success"
//     },
//     {   id:uuidv4(),
//         username:"ShradhaKhapra",
//         content:"I love playing Game"
//     },
// ];
app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
});
app.post("/posts", (req, res) => {
    const { username, content } = req.body;

    posts.push({
        id: uuidv4(),
        username,
        content
    });

    savePosts();   // ✅ ADD THIS
    res.redirect("/posts");
});


app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
});
app.get("/posts/:id", (req, res) => {
  const { id } = req.params;

  const post = posts.find(p => p.id === id);

  if (!post) {
    return res.status(404).send("Post not found");
  }

  res.render("show.ejs", { post });
});


// app.get("/posts/:id",(req,res)=>{
//    let {id}=req.params;

//   let post = posts.find(p => p.id === id);
// //console.log(post);
//    res.render("show.ejs",{post});
// });


// app.post("/posts",(req,res)=>{
//     let {username,content}=req.body;
//     posts.push({id:uuidv4(),username,content});
//    // res.send("post request working");
//    res.redirect("/posts");
// });



// app.patch("/posts/:id",(req,res)=>{
//     let {id}=req.params;
//     let newContent=req.body.content;
// const post = posts.find(p => p.id === id);
// post.content=newContent;
// console.log(post);
//     res.redirect("/posts");
// });
app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find(p => p.id === id);

    post.content = req.body.content;

    savePosts();   // ✅ ADD THIS
    res.redirect("/posts");
});

// app.get("/posts/:id/edit",(req,res)=>{
//     let {id}=req.params;
//     let post=posts.find((p) => id===p.id);
//     res.render("edit.ejs",{post});

// });
app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).send("Post not found");
    }

    res.render("edit.ejs", { post });
});



// app.delete("/posts/:id",(req,res)=>{
//      let {id}=req.params;
//     posts=posts.filter((p) => id!==p.id);
//    res.redirect("/posts");
// })
// app.listen(port,()=>{
//     console.log("listening to port : 8080");
// });
app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;

    posts = posts.filter(p => p.id !== id);

    savePosts();   // ✅ ADD THIS
    res.redirect("/posts");
});
app.listen(port,()=>{
    console.log("listening to port : 8080");
});