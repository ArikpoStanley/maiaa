import jsonServer from 'json-server';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, 'db.json'));
const middlewares = jsonServer.defaults()
const port = process.env.PORT || 3020

server.use(middlewares)
server.use(jsonServer.bodyParser)

function applyFilters(arr, { q, city, minCapacity, maxPrice, vatScenario }) {
  let out = arr
  if (q) {
    const term = q.toLowerCase()
    out = out.filter(r => r.title.toLowerCase().includes(term) || r.description.toLowerCase().includes(term))
  }
  if (city) out = out.filter(r => r.primaryLocation.city.toLowerCase() === city.toLowerCase())
  if (minCapacity) out = out.filter(r => r.capacity >= Number(minCapacity))
  if (maxPrice) out = out.filter(r => r.pricingPlans.some(p => p.amount <= Number(maxPrice)))
  if (vatScenario) out = out.filter(r => r.vatInfo.id === vatScenario)
  return out
}

function priceStats(list) {
  const prices = list.flatMap(r => r.pricingPlans.map(p => p.amount))
  if (prices.length === 0) return { min: 0, max: 0, distribution: [] }
  const min = Math.min(...prices)
  const max = Math.max(...prices)
  const bucketSize = Math.ceil((max - min + 1) / 5)
  const buckets = Array.from({ length: 5 }).map((_, idx) => {
    const low = min + bucketSize * idx
    const high = Math.min(low + bucketSize - 1, max)
    const count = list.filter(r => r.pricingPlans.some(p => p.amount >= low && p.amount <= high)).length
    return { meeting_room_count: count, price_bucket: `${low}-${high}` }
  })
  return { min, max, distribution: buckets }
}

server.get('/meeting-rooms/search', (req, res) => {
  const pageNumber = Number(req.query.pageNumber ?? 1)
  const pageSize = Number(req.query.pageSize ?? 10)
  const all = applyFilters(router.db.get('meetingRooms').value(), req.query)
  const start = (pageNumber - 1) * pageSize
  const paged = all.slice(start, start + pageSize)
  const { min, max, distribution } = priceStats(all)
  res.json({
    meetingRooms: paged,
    pagination: { pageNumber, pageSize, hasNext: start + pageSize < all.length },
    priceDistribution: distribution,
    priceRange: { min, max },
    totalCount: all.length
  })
})

server.post('/bookings', (req, res) => {
  const { meetingRoomId, startDate, endDate, addOnIds } = req.body
  const room = router.db.get('meetingRooms').find({ id: meetingRoomId }).value()
  if (!room) return res.status(404).json({ error: 'Meeting room not found' })
  const booking = {
    id: `booking-${Date.now()}`,
    meetingRoomId,
    startDate,
    endDate,
    addOns: room.addOns.filter(a => addOnIds.includes(a.id)),
    status: 'CONFIRMED',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
  router.db.get('bookings').push(booking).write()
  res.status(201).json(booking)
})

server.use(router)
server.listen(port, () => console.log(`json-server on ${port}`))
