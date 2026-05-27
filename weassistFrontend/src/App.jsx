import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";

export default function App() {
  const [items, setItems] = useState([
    {
      itemName: "",
      itemType: "",
      purchaseDate: "",
      stock_available: false,
    },
  ]);
  const [tableData, setTableData] = useState([]);

const [editItem, setEditItem] = useState(null);
   const handleChange = (index, e) => {
    const { name, value, type, checked } = e.target;

    const updatedItems = [...items];

    updatedItems[index][name] =
      type === "checkbox" ? checked : value;

    setItems(updatedItems);
  };
const addItem=()=>{
setItems([...items,
  {
    itemName:"",
   itemType:"",
    purchaseDate:"",
    stock_available:false,
  }
])
}
  const handleSubmit=async(e)=>{
e.preventDefault();
console.log(items)
try {
 const response= await axios.post("http://localhost:5000/api/add-items",{items});
 alert("Form submitted successfully");
fetchItems();
} catch (error) {
  
}


  };
const fetchItems = async () => {

  try {

    const response = await axios.get(
      "http://localhost:5000/api/items"
    );

    setTableData(response.data);
   

  } catch (error) {

    console.log(error);
  }
};
 console.log("TABLE ITEM:", tableData);
useEffect(() => {

  fetchItems();

}, []);

const updateItem = async () => {
  try {
    await axios.put(
      `http://localhost:5000/api/update-item/${editItem.id}`,
      {
        name: editItem.name,
        item_type_id: editItem.item_type_id,
        purchase_date: editItem.purchase_date,
        stock_available: editItem.stock_available
      }
    );

    setEditItem(null);
    fetchItems();
  } catch (error) {
    console.log("Update failed", error);
  }
};
const deleteItem=async(id)=>{
try {
  await axios.delete(`http://localhost:5000/api/delete-item/${id}`);
  fetchItems();
} catch (error) {
  console.log(error);
  
}
};
const handleEdit = (item) => {
  console.log(item,'after edit')
 setEditItem({
  id:item.item_id,
    name: item.name,
    type_name: item.type_name,
    purchase_date: item.purchase_date,
    stock_available: item.stock_available,
    item_type_id: item.item_type_id
  });
};  
  return(
<>
   <div className="min-h-screen bg-blue-100 flex items-center justify-center p-6">
      
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl p-8">
        
       
        <h1 className="text-4xl font-bold text-center text-blue-800 mb-8">
          Purchase Form
        </h1>

        <form onSubmit={handleSubmit}>
{items.map((item, index) => (
       
          <div  key={index} className="bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition duration-300">

            <h2 className="text-2xl font-semibold text-gray-700 mb-6">
              Item {index + 1}
            </h2>

            {/* Item Name */}
            <div className="mb-5">
              <label className="block text-gray-700 font-medium mb-2"  name="itemName">
                Item Name
              </label>

              <input
                type="text"
                 name="itemName"
                placeholder="Enter item name"
                 value={item.itemName}
              onChange={(e) => handleChange(index, e)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            {/* Item Type */}
            <div className="mb-5">
              <label className="block text-gray-700 font-medium mb-2 " name="itemType">
                Item Type
              </label>
 <select
              name="itemType"
              value={item.itemType}
              onChange={(e) => handleChange(index, e)}
             
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <option value="">Select Type</option>
              <option value="1">
                Electronics
              </option>
              <option value="2">
                Furniture
              </option>
              <option value="3">
                Clothing
              </option>
               <option value="4">
                Books
              </option>
            </select>
             
            </div>

            {/* Purchase Date */}
            <div className="mb-5">
              <label className="block text-gray-700 font-medium mb-2"  name="purchaseDate">
                Purchase Date
              </label>

              <input
                type="date"
                 name="purchaseDate"
              value={item.purchaseDate}
              onChange={(e) => handleChange(index, e)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            {/* Checkbox */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                 name="stock_available"
                checked={item.stock_available}
                onChange={(e) => handleChange(index, e)}
                className="w-5 h-5 accent-blue-600"
              />

              <label className="text-gray-700 font-medium"  name="stock_available">
                Stock Available
              </label>
            </div>

          </div>
  ))}
          {/* Buttons */}
          <div className="flex justify-center gap-5 pt-4">

            <button
            onClick={addItem}
              type="button"
              className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-xl shadow-md transition duration-300"
            >
              + Add Item
            </button>

            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl shadow-md transition duration-300"
            >
              Submit Purchase
            </button>

          </div>

        </form>

      </div>
    </div>
{editItem && (
  <div className="p-4 border mb-5 bg-gray-100">

    <input
      value={editItem.name}
      onChange={(e) =>
        setEditItem({ ...editItem, name: e.target.value })
      }
    />

    <input
      value={editItem.item_type_id}
      onChange={(e) =>
        setEditItem({ ...editItem, item_type_id: e.target.value })
      }
    />

    <input
      type="date"
      value={editItem.purchase_date}
      onChange={(e) =>
        setEditItem({ ...editItem, purchase_date: e.target.value })
      }
    />

    <button
      onClick={updateItem}
      className="bg-green-500 text-white px-3 py-1 ml-2"
    >
      Save
    </button>

  </div>
)}

            <div className="mt-10 overflow-x-auto">

  <table className="w-full border border-gray-300  rounded-3xl">

    <thead className="bg-blue-600 text-white">

      <tr>

        <th className="p-3 border">
          Item Name
        </th>

        <th className="p-3 border">
          Item Type
        </th>

        <th className="p-3 border">
          Purchase Date
        </th>

        <th className="p-3 border">
          Stock
        </th>

        <th className="p-3 border">
          Actions
        </th>

      </tr>
    </thead>

    <tbody>

      {tableData.map((item) => (

        <tr
          key={item.id}
          className="text-center"
        >

          <td className="p-3 border">
            {item.name}
          </td>

          <td className="p-3 border">
            {item.type_name}
          </td>

          <td className="p-3 border">
            {item.purchase_date}
          </td>

          <td className="p-3 border">

            {item.stock_available
              ? "Available"
              : "Not Available"}

          </td>

          <td className="p-3 border flex justify-center gap-3">

            {/* <button
              onClick={() =>
                updateItem(item.id, item)
              }
              className="bg-yellow-500 text-white px-4 py-1 rounded"
            >
              Update
            </button> */}

            <button
  onClick={() => handleEdit(item)}
  className="bg-yellow-500 text-white px-4 py-1 rounded"
>
  Edit
</button>

            <button
             onClick={()=>
              deleteItem(item.item_id)
             }
              className="bg-red-500 text-white px-4 py-1 rounded"
            >
              Delete
            </button>

          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
</>
  )  
}