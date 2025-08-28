const mongoose = require("mongoose");

const Chat = require("./models/chat.js");

main()
  .then(() => {
    console.log("Connected To MongoDB");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/chatapp");
}

let allChats =[
     {
    from: "ALI",
    to: "NITIN",
    msg: "Hi",
    created_at: Date.now(),
},
    {
    from: "NITIN",
    to: "ALI",
    msg: "Hello! How are you?",
    created_at: new Date(),
  },

  {
    from: "JASIM",
    to: "ANUSHKA",
    msg: "Are you coming to class tomorrow?",
    created_at: new Date(),
  },

  {
    from: "ANUSHKA",
    to: "JASIM",
    msg: "Yes, I’ll be there!",
    created_at: new Date(),
  },

  {
    from: "AHMAD",
    to: "ZOYA",
    msg: "Don’t forget about the meeting.",
    created_at: new Date(),
  },

  {
    from: "ZOYA",
    to: "AHMAD",
    msg: "Sure, I’ve marked it on my calendar.",
    created_at: new Date(),
  },
];


Chat.insertMany(allChats);
