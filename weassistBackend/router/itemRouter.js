const express = require("express");

const router = express.Router();

const {
  addItems,
  getItems,
  updateItem,
  deleteItem,
} = require("../controller/itemController");

// POST
router.post("/add-items", addItems);

// GET
router.get("/items", getItems);

// UPDATE
router.put("/update-item/:id", updateItem);

// DELETE
router.delete("/delete-item/:id", deleteItem);

module.exports = router;