import express from 'express';
import cors from 'cors';

// Import Mock Data
import events from "./eventMock";

const app = express();

app.use(cors()); // Allows all origins

// GET - Retrieve all eventslist
app.get('/eventslist', (req, res) => {
  res.json(events);
});

app.get('/event/:id', (req, res) => {
  const { id } = req.params;
  const eventDetail = events.find(e=> e.id == id )
  res.json(eventDetail);
})

app.put('/booking', (req, res) => {
  // need name, email, phone number, event id
})

app.listen(8080, () => {
  console.log('REST API server running on port 8080');
});