const socket = io();

// Prompt user for a name
const username = prompt("Enter your name:") || "Anonymous";


if (navigator.geolocation) {
  navigator.geolocation.watchPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      socket.emit("send-location", { latitude, longitude });
      //   console.log("My location:", latitude, longitude);
    },
    (error) => {
      console.log(error);
    },
    {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0,
    }
  );
}

let map = L.map("map").setView([0, 0], 12);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "Omkar Kurade ",
}).addTo(map);

const markers = {};

socket.on("receive-location", (data) => {
  const { id, latitude, longitude } = data;

  //   map.setView([latitude, longitude]);

  if (markers[id]) {
    // update marker & circle
    markers[id].setLatLng([latitude, longitude]);
    markers[id].circle.setLatLng([latitude, longitude]);
    markers[id].circle.setRadius(accuracy);
  } else {
    // create marker with username popup
    markers[id] = L.marker([latitude, longitude])
      .addTo(map)
      .bindPopup(`<b>${username}</b>`)
      .openPopup();
    // accuracy circle (blue area)
    const circle = L.circle([latitude, longitude], {
      radius: accuracy,
      color: "blue",
      fillColor: "blue",
      fillOpacity: 0.2,
    }).addTo(map);

    markers[id] = { markers, circle };

    // center map on new user
    map.setView([latitude, longitude], 15);
  }
});

socket.on("user-disconnect", (id) => {
  if (markers[id]) {
    map.removeLayer(markers[id]);
    delete markers[id];
  }
});
