// Bookings API
const express = require("express");
const router = express.Router();
const { readData, writeData } = require("../utils/jsonStore");

// GET /api/bookings
router.get("/", (req, res) => {
  const bookings = readData("bookings.json");
  res.json(bookings);
});

// POST /api/bookings
router.post("/", (req, res) => {
  const { roomId, clubName, date, startTime, endTime, purpose } = req.body || {};
  const required = [roomId, clubName, date, startTime, endTime];
  if (required.some((value) => typeof value !== "string" || !value.trim())) {
    return res.status(400).json({ error: "Please fill in all required fields." });
  }
  if (purpose !== undefined && typeof purpose !== "string") {
    return res.status(400).json({ error: "Purpose must be text." });
  }

  const rooms = readData("rooms.json");
  if (!rooms.some((room) => room.id === roomId)) {
    return res.status(400).json({ error: "Please select a valid room." });
  }

  const timePattern = /^([01][0-9]|2[0-3]):[0-5][0-9]$/;
  const parsedDate = new Date(date + "T00:00:00Z");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date) {
    return res.status(400).json({ error: "Please enter a valid date." });
  }
  if (!timePattern.test(startTime) || !timePattern.test(endTime) || endTime <= startTime) {
    return res.status(400).json({ error: "End time must be after start time." });
  }

  const bookings = readData("bookings.json");
  const conflict = bookings.some((booking) =>
    booking.roomId === roomId && booking.date === date &&
    startTime < booking.endTime && endTime > booking.startTime
  );
  if (conflict) {
    return res.status(409).json({ error: "This room is already booked for that time." });
  }

  let id = Date.now();
  while (bookings.some((booking) => booking.id === String(id))) {
    id++;
  }
  const newBooking = {
    id: String(id),
    roomId: roomId,
    clubName: clubName.trim(),
    date: date,
    startTime: startTime,
    endTime: endTime,
    purpose: (purpose || "").trim()
  };
  bookings.push(newBooking);
  writeData("bookings.json", bookings);
  res.status(201).json(newBooking);
});

// DELETE /api/bookings/:id
router.delete("/:id", (req, res) => {
  const bookings = readData("bookings.json");
  const remaining = bookings.filter((booking) => booking.id !== req.params.id);
  if (remaining.length === bookings.length) {
    return res.status(404).json({ error: "Booking not found" });
  }
  writeData("bookings.json", remaining);
  res.status(200).json({ message: "Booking canceled" });
});

module.exports = router;
