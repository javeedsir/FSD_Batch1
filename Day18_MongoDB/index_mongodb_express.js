
import  express from 'express'

import mongoose  from "mongoose";

const app = express();
const PORT = 3000;


//connect to MongoDB
 mongoose.connect("mongodb://localhost:27017/EmpDB")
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

app.get('/', (req, res) => {
  res.send('API is running...');
});



