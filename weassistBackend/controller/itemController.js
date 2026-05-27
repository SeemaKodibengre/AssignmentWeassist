const db = require("../db");



const addItems = (req, res) => {
console.log(req.body.items);
  const items = req.body.items;

  if (!items || items.length === 0) {

    return res.status(400).json({
      message: "Items are required",
    });
  }

  for (let item of items) {

    const sql = `
      INSERT INTO items
      (
        name,
        purchase_date,
        stock_available,
        item_type_id
      )

      VALUES (?, ?, ?, ?)
    `;

    const values = [
      item.itemName,
      item.purchaseDate,
      item.stock_available,
      item.itemType,
    ];

    db.query(sql, values, (err) => {

      if (err) {

        return res.status(500).json({
          message: "Database Error",
        });
      }
    });
  }

  res.status(200).json({
    message: "Items Added",
  });
};



const getItems = (req, res) => {

  const sql = `
   SELECT 
  items.id AS item_id,
  items.name,
  items.item_type_id,
  items.purchase_date,
  items.stock_available,
  item_types.type_name
FROM items
JOIN item_types
ON items.item_type_id = item_types.id
  `;

  db.query(sql, (err, result) => {

    if (err) {

      return res.status(500).json({
        message: "Error Fetching Data",
      });
    }

    res.status(200).json(result);
  });
};



const updateItem = (req, res) => {
  const { id } = req.params;
console.log(req.body)
  const {
    name,
   
    stock_available,
    item_type_id,
  } = req.body;
const purchase_date = new Date(req.body.purchase_date)
  .toISOString()
  .split("T")[0];
  const sql = `
    UPDATE items
    SET
      name = ?,
      purchase_date = ?,
      stock_available = ?,
      item_type_id = ?
    WHERE id = ?
  `;

  const values = [
    name,
    purchase_date,
    stock_available,
    item_type_id,
    id
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Updated successfully",
      result
    });
  });
};



const deleteItem = (req, res) => {

  const { id } = req.params;

  const sql = `
    DELETE FROM items
    WHERE id = ?
  `;

  db.query(sql, [id], (err) => {

    if (err) {

      return res.status(500).json({
        message: "Delete Failed",
      });
    }

    res.status(200).json({
      message: "Item Deleted",
    });
  });
};

module.exports = {
  addItems,
  getItems,
  updateItem,
  deleteItem,
};