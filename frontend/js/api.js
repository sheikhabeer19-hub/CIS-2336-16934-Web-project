// All requests to the backend are made in this file.
async function readResponse(response) {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Something went wrong.");
  }
  return data;
}

async function getRooms() {
  const response = await fetch("/api/rooms");
  return readResponse(response);
}

async function getRoomById(id) {
  const response = await fetch(`/api/rooms/${encodeURIComponent(id)}`);
  return readResponse(response);
}

async function getBookings() {
  const response = await fetch("/api/bookings");
  return readResponse(response);
}

async function createBooking(bookingData) {
  const response = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bookingData)
  });
  return readResponse(response);
}

async function deleteBooking(id) {
  const response = await fetch(`/api/bookings/${encodeURIComponent(id)}`, {
    method: "DELETE"
  });
  return readResponse(response);
}
