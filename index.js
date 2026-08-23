const express = require("express");
const chat = require("./database/schema.js");
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
require("dotenv").config();
const app = express();

mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => console.log("Database Connected Successfully!"))
  .catch((err) => {
    console.log("Mongodb connection failed ", err);
  });

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(methodOverride("_method"));

app.get("/", (req, res) => {
  res.redirect("/chats");
});

// Show route
app.get("/chats", async (req, res) => {
  let chats = await chat.find({});
  res.render("index", { chats });
});

// New Route
app.get("/chats/new", (req, res) => {
  res.render("new");
});

// Create Route
app.post("/chats", async (req, res) => {
  let data = req.body;
  chat
    .insertOne(data)
    .then((result) => {})
    .catch((err) => {
      console.log("Data insertion failed!!", err);
    });

  res.redirect("/chats");
});

// Edit Route
app.get("/chats/:id/edit", async (req, res) => {
  let { id } = req.params;
  let data = await chat.findById(id);
  res.render("edit", { data });
});

// Update Route
app.patch("/chats/:id", async (req, res) => {
  let { id } = req.params;
  let data = req.body;

  chat
    .findByIdAndUpdate(id, { message: data.message })
    .then((result) => {
      console.log("chat updated Successfully");
    })
    .catch((err) => {
      console.log("Chat updation failed!!", err);
    });

  res.redirect("/chats");
});

// Delete Route
app.delete("/chats/:id", async (req, res) => {
  let { id } = req.params;
  await chat.findByIdAndDelete(id);
  res.redirect("/chats");
});
app.listen(process.env.PORT, () => {
  console.log(`Server is live on http://localhost:${process.env.PORT}`);
});
