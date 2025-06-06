const jsonServer  = require('json-server');
const server      = jsonServer.create();
const path        = require('path'); 
const router = jsonServer.router(path.join(__dirname, 'db.json'));
const middlewares = jsonServer.defaults();
const port        = process.env.PORT || 3001;

server.use(middlewares);
server.use(jsonServer.bodyParser);




server.get('/meeting-rooms/search', (req, res) => {
  const { q, city, minCapacity, maxPrice, vatScenario } = req.query;
  let results = router.db.get('meetingRooms').value();
  
  if (q) {
    const searchTerm = q.toLowerCase();
    results = results.filter(room => 
      room.name.toLowerCase().includes(searchTerm) || 
      room.about.toLowerCase().includes(searchTerm)
    );
  }
  
  if (city) {
    results = results.filter(room => 
      room.primaryLocation?.city?.toLowerCase() === city.toLowerCase()
    );
  }
  
  if (minCapacity) {
    results = results.filter(room => 
      room.capacity >= parseInt(minCapacity)
    );
  }
  
  if (maxPrice) {
    results = results.filter(room => 
      room.pricingPlans.some(plan => plan.amount <= parseInt(maxPrice))
    );
  }

  if (vatScenario) {
    results = results.filter(room => 
      room.vatInfo.id === vatScenario
    );
  }
  
  res.json(results);
});

// Add booking endpoint
server.post('/bookings', (req, res) => {
  const { meetingRoomId, startDate, endDate, addOnIds } = req.body;
  const meetingRoom = router.db.get('meetingRooms')
    .find({ id: meetingRoomId })
    .value();

  if (!meetingRoom) {
    return res.status(404).json({ error: 'Meeting room not found' });
  }

  const booking = {
    id: `booking-${Date.now()}`,
    meetingRoomId,
    startDate,
    endDate,
    addOns: meetingRoom.addOns.filter(addOn => addOnIds.includes(addOn.id)),
    status: 'CONFIRMED',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  router.db.get('bookings').push(booking).write();
  res.status(201).json(booking);
});

// Use default router
server.use(router);

server.listen(port, () => {
  console.log(`JSON Server is running on port ${port}`);
});