const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const twilio = require('twilio');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../mi-proyecto-de-rutas')));

// MongoDB connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/communitytrucks', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Schemas
const truckSchema = new mongoose.Schema({
  id: String,
  route: [String], // array of stops
  currentLocation: String,
});

const Truck = mongoose.model('Truck', truckSchema);

const requestSchema = new mongoose.Schema({
  userLocation: String,
  destination: String,
  truckId: String,
  status: { type: String, default: 'pending' },
  createdAt: { type: Date, default: Date.now },
});

const Request = mongoose.model('Request', requestSchema);

// Initialize sample data
const initData = async () => {
  try {
    const existing = await Truck.findOne({ id: 'truck1' });
    if (!existing) {
      const truck = new Truck({
        id: 'truck1',
        route: ['Downtown', 'Market Square', 'Residential Area'],
        currentLocation: 'Downtown'
      });
      await truck.save();
      console.log('Sample truck data inserted');
    }
  } catch (error) {
    console.error('Error initializing data:', error);
  }
};

initData();

// Twilio setup (placeholder)
const client = (process.env.TWILIO_SID && process.env.TWILIO_SID.startsWith('AC')) ? twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN) : null;

// API endpoints
app.get('/api/trucks/:id/route', async (req, res) => {
  try {
    const truck = await Truck.findOne({ id: req.params.id });
    if (truck) {
      res.json({ route: truck.route, currentLocation: truck.currentLocation });
    } else {
      res.status(404).json({ error: 'Truck not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/requests', async (req, res) => {
  try {
    const { userLocation, destination, truckId } = req.body;
    const request = new Request({ userLocation, destination, truckId });
    await request.save();

    // Send SMS notification (placeholder)
    // await client.messages.create({
    //   body: 'Your request has been submitted. The truck will pick you up soon.',
    //   from: process.env.TWILIO_PHONE,
    //   to: '+1234567890' // user's phone
    // });

    res.json({ message: 'Request submitted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000, '0.0.0.0', () => console.log('Server running on port 3000'));