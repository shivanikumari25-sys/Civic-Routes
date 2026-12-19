
import { useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  ZoomControl,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./IssueMap.css";

// Custom marker icons
const createIssueIcon = (priority) => {
  const colors = {
    Low: "#16a34a",
    Medium: "#2563eb",
    High: "#ea580c",
    Urgent: "#dc2626",
  };

  const color = colors[priority] || colors.Medium;

  return L.divIcon({
    className: "cr-map-marker-wrapper",
    html: `
      <div class="cr-map-marker" style="--marker-color:${color}">
        <span></span>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16],
  });
};

// Map center update
function MapCenter({ center }) {
  const map = useMap();

  useMemo(() => {
    if (
      center &&
      Number.isFinite(Number(center.lat)) &&
      Number.isFinite(Number(center.lng))
    ) {
      map.setView(
        [Number(center.lat), Number(center.lng)],
        map.getZoom()
      );
    }
  }, [center, map]);

  return null;
}

function IssueMap({
  issues = [],
  center = { lat: 25.5941, lng: 85.1376 },
  zoom = 12,
  height = "450px",
  onIssueClick,
}) {
  const validIssues = issues.filter((issue) => {
    const lat = Number(issue.latitude ?? issue.location?.latitude);
    const lng = Number(issue.longitude ?? issue.location?.longitude);

    return (
      Number.isFinite(lat) &&
      Number.isFinite(lng) &&
      lat >= -90 &&
      lat <= 90 &&
      lng >= -180 &&
      lng <= 180
    );
  });

  const mapCenter = [
    Number(center.lat),
    Number(center.lng),
  ];

  const getCoordinates = (issue) => [
    Number(issue.latitude ?? issue.location?.latitude),
    Number(issue.longitude ?? issue.location?.longitude),
  ];

  return (
    <div className="cr-issue-map-section">
      <div className="cr-issue-map-heading">
        <div>
          <span className="cr-map-eyebrow">LIVE ISSUE TRACKING</span>
          <h2>Nearby Civic Issues</h2>
          <p>Explore reported civic problems in your area.</p>
        </div>

        <div className="cr-map-count">
          <span className="cr-map-count-dot"></span>
          {validIssues.length} Issues
        </div>
      </div>

      <div
        className="cr-issue-map-container"
        style={{ height }}
      >
        <MapContainer
          center={mapCenter}
          zoom={zoom}
          scrollWheelZoom={true}
          zoomControl={false}
          className="cr-leaflet-map"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <ZoomControl position="bottomright" />

          <MapCenter center={center} />

          {validIssues.map((issue) => (
            <Marker
              key={issue._id}
              position={getCoordinates(issue)}
              icon={createIssueIcon(issue.priority)}
              eventHandlers={{
                click: () => onIssueClick?.(issue),
              }}
            >
              <Popup>
                <div className="cr-map-popup">
                  <h3>
                    {issue.title || "Civic Issue"}
                  </h3>

                  <p>
                    {issue.category || "Other"}
                  </p>

                  <div className="cr-popup-details">
                    <span>
                      Priority: {issue.priority || "Medium"}
                    </span>

                    <span>
                      Status: {issue.status || "Pending"}
                    </span>
                  </div>

                  <p className="cr-popup-location">
                    {typeof issue.location === "string"
                      ? issue.location
                      : issue.location?.address || "Location unavailable"}
                  </p>

                  {onIssueClick && (
                    <button
                      type="button"
                      className="cr-popup-button"
                      onClick={() => onIssueClick(issue)}
                    >
                      View Issue Details
                    </button>
                  )}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <div className="cr-map-legend">
        <span className="cr-legend-title">Priority:</span>

        <span>
          <i className="cr-legend-dot low"></i>
          Low
        </span>

        <span>
          <i className="cr-legend-dot medium"></i>
          Medium
        </span>

        <span>
          <i className="cr-legend-dot high"></i>
          High
        </span>

        <span>
          <i className="cr-legend-dot urgent"></i>
          Urgent
        </span>
      </div>

      {validIssues.length === 0 && (
        <div className="cr-map-empty">
          <p>No location-based issues available.</p>
          <span>
            Issues will appear here when valid coordinates are provided.
          </span>
        </div>
      )}
    </div>
  );
}

export default IssueMap;
