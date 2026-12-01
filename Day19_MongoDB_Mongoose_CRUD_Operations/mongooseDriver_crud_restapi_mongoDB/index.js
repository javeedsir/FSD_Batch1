
import  express from 'express'

import mongoose  from "mongoose";

const app = express();
const PORT =  3000

// 1. Middleware to parse incoming JSON payloads
app.use(express.json());

//connect to MongoDB
 mongoose.connect("mongodb://127.0.0.1:27017/ItemsDB")
 .then(() => {
    console.log('Connected to MongoDB');
    // Start the server only after a successful DB connection
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });


  // 3. Define a Mongoose Schema & Model
const itemSchema = new mongoose.Schema({
  _id:{type:Number, required:true},
  name: { type: String, required: true },
  quantity: { type: Number, default: 1 },
  dop:{type:Date , required: true} ,
  city:{type:String }
});

const Item = mongoose.model('Item', itemSchema);

// 4. CRUD ROUTES

// CREATE (POST) - Add a new item
app.post('/api/items', async (req, res) => {
  try {
    const newItem = await Item.create(req.body);
    res.status(201).json(newItem);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ ALL (GET) - Fetch all items
app.get('/api/items', async (req, res) => {
  try {
    const items = await Item.find();
    res.status(200).json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ ONE (GET) - Fetch a single item by ID
app.get('/api/items/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.status(200).json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// UPDATE (PUT) - Update an existing item by ID
app.put('/api/items/:id', async (req, res) => {
  try {
    const updatedItem = await Item.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true } // Returns the updated document
    );
    if (!updatedItem) return res.status(404).json({ message: 'Item not found' });
    res.status(200).json(updatedItem);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// DELETE (DELETE) - Remove an item by ID
app.delete('/api/items/:id', async (req, res) => {
  try {
    const deletedItem = await Item.findByIdAndDelete(req.params.id);
    if (!deletedItem) return res.status(404).json({ message: 'Item not found' });
    res.status(200).json({ message: 'Item deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


