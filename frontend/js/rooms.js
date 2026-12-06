// rooms.js
//
// Renders the list of rooms on index.html.
// This file is DONE FOR YOU as a worked example - study how it
// builds HTML from data and reads DOM elements before you write
// booking.js and my-bookings.js yourself.

async function renderRooms() {
  const container = document.getElementById("room-list");
  const capacity = Number(document.getElementById("min-capacity").value) || 0;
  try {
    const rooms = await getRooms();
    const matching = rooms.filter((room) => room.capacity >= capacity);
    if (matching.length === 0) {
      container.innerHTML = "<p>No rooms available for that capacity.</p>";
      return;
    }
    container.innerHTML = matching.map(roomToCardHtml).join("");
  } catch (error) {
    container.textContent = "Could not load rooms. " + error.message;
  }
}

function roomToCardHtml(room) {
  const equipmentList = room.equipment
    .map((item) => `<li>${item}</li>`)
    .join("");

  const foodBadge = room.foodAllowed
    ? `<span class="badge food-yes">Food Allowed</span>`
    : `<span class="badge food-no">No Food</span>`;

  return `
    <div class="room-card">
      <h3>${room.name}</h3>
      <p><strong>Capacity:</strong> ${room.capacity} people</p>
      <p><strong>Equipment:</strong></p>
      <ul>${equipmentList}</ul>
      ${foodBadge}
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  renderRooms();
  document.getElementById("min-capacity").addEventListener("change", renderRooms);
});
