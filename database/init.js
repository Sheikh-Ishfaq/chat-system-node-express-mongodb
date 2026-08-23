const { chat } = require("./schema.js");
chat
  .insertMany([
    { from: "Ishfaq", to: "Dinesh", message: "How are you" },
    { from: "Dinesh", to: "Ishfaq", message: "I am fine, How about you?" },
  ])
  .then((result) => {
    console.log("Data inserted ", result);
  })
  .catch((err) => {
    console.log("Error while inserting data ", err);
  });
