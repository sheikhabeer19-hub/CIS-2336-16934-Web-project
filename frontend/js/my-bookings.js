// Displays bookings and lets the user cancel one.
async function renderBookings() {
  const container = document.getElementById("bookings-list");
  const statusEl = document.getElementById("bookings-status");
  try {
    const bookings = await getBookings();
    container.innerHTML = "";
    if (bookings.length === 0) {
      container.textContent = "No bookings yet. Book a room to get started.";
      return;
    }

    const rooms = await getRooms();
    bookings.forEach((booking) => {
      const room = rooms.find((item) => item.id === booking.roomId);
      const item = document.createElement("div");
      item.className = "booking-item";
      const details = document.createElement("div");
      const heading = document.createElement("h3");
      heading.textContent = room ? room.name : booking.roomId;
      details.appendChild(heading);

      const lines = [
        "Club: " + booking.clubName,
        "Date: " + booking.date,
        "Time: " + booking.startTime + " - " + booking.endTime,
        "Purpose: " + (booking.purpose || "Not specified")
      ];
      lines.forEach((line) => {
        const paragraph = document.createElement("p");
        paragraph.textContent = line;
        details.appendChild(paragraph);
      });

      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "Cancel";
      button.dataset.id = booking.id;
      button.addEventListener("click", async () => {
        button.disabled = true;
        await handleCancelClick(button.dataset.id);
        button.disabled = false;
      });
      item.appendChild(details);
      item.appendChild(button);
      container.appendChild(item);
    });
  } catch (error) {
    container.textContent = "Could not load bookings.";
    statusEl.textContent = error.message;
    statusEl.className = "status-message error";
  }
}

async function handleCancelClick(bookingId) {
  const statusEl = document.getElementById("bookings-status");
  try {
    await deleteBooking(bookingId);
    statusEl.textContent = "Booking canceled.";
    statusEl.className = "status-message success";
    await renderBookings();
  } catch (error) {
    statusEl.textContent = error.message;
    statusEl.className = "status-message error";
  }
}

document.addEventListener("DOMContentLoaded", renderBookings);
