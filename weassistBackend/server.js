const express = require("express");

const cors = require("cors");
const itemRoutes = require("./router/itemRouter");


const app = express();


app.use(cors());

app.use(express.json());

app.use("/api", itemRoutes);


app.listen(5000, () => {
  console.log("Server Running On Port 5000");
});