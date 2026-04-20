const locations = require("./locations");
const wktPolygonPoints = require("./myWktPolygonPoints");

function polygonWktToObjects(wkt) {
  const coordsText = wkt
    .trim()
    .replace(/^POLYGON\s*\(\(\s*/i, "")
    .replace(/\s*\)\)\s*$/, "");

  return coordsText.split(",").map((pair) => {
    const [lng, lat] = pair.trim().split(/\s+/).map(Number);
    return { lat, lng };
  });
}

function pointInPolygon(point, polygon) {
  const x = Number(point.lng || point.long);
  const y = Number(point.lat);

  if (isNaN(x) || isNaN(y)) return false;

  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i].lng;
    const yi = polygon[i].lat;
    const xj = polygon[j].lng;
    const yj = polygon[j].lat;

    const intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;

    if (intersect) inside = !inside;
  }
  return inside;
}

const polygonObject = polygonWktToObjects(wktPolygonPoints);

// === FILTERING ===
const locationsInsidePolygon = locations.filter((loc) =>
  pointInPolygon(loc, polygonObject),
);

console.log("Total Location:", locations.length);
console.log("Points inside polygon:", locationsInsidePolygon.length);
console.log(locationsInsidePolygon);
