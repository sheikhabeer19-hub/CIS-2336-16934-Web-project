// Handles the booking form on booking.html.
async function populateRoomSelect() {
  const select = document.getElementById("room-select");
  const statusEl = document.getElementById("form-status");
  try {
    const rooms = await getRooms();
    rooms.forEach((room) => {
      const option = document.createElement("option");
      option.value = room.id;
      option.textContent = room.name;
      select.appendChild(option);
    });
  } catch (error) {
    statusEl.textContent = "Could not load rooms. " + error.message;
    statusEl.className = "status-message error";
  }
}

async function handleBookingSubmit(event) {
  event.preventDefault();
  const statusEl = document.getElementById("form-status");
  const button = event.target.querySelector("button[type='submit']");
  const bookingData = {
    roomId: document.getElementById("room-select").value,
    clubName: document.getElementById("club-name").value.trim(),
    date: document.getElementById("date").value,
    startTime: document.getElementById("start-time").value,
    endTime: document.getElementById("end-time").value,
    purpose: document.getElementById("purpose").value.trim()
  };

  if (!bookingData.clubName || !bookingData.roomId || !bookingData.date ||
      !bookingData.startTime || !bookingData.endTime) {
    statusEl.textContent = "Please fill in all required fields.";
    statusEl.className = "status-message error";
    return;
  }
  if (bookingData.endTime <= bookingData.startTime) {
    statusEl.textContent = "End time must be after start time.";
    statusEl.className = "status-message error";
    return;
  }

  button.disabled = true;
  try {
    await createBooking(bookingData);
    statusEl.textContent = "Room booked successfully!";
    statusEl.className = "status-message success";
    event.target.reset();
  } catch (error) {
    statusEl.textContent = error.message;
    statusEl.className = "status-message error";
  } finally {
    button.disabled = false;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  populateRoomSelect();
  document.getElementById("booking-form")
    .addEventListener("submit", handleBookingSubmit);
});
