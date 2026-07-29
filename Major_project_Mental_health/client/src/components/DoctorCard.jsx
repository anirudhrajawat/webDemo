import React from "react";

export default function DoctorCard({ doctor }) {
  const mapsUrl =
    "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(doctor.address);

  return (
    <a className="doctor-card" href={mapsUrl} target="_blank" rel="noopener noreferrer">
      <h3>{doctor.name}</h3>
      <p className="doctor-address">{doctor.address}</p>
      <p className="doctor-hours">{doctor.hours}</p>
    </a>
  );
}
