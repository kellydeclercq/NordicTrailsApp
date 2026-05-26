import type { TrailCoords } from "../types/uploadRoute";


export const getTrailCoordinates = async (
  gpxFile: File,
): Promise<TrailCoords | null> => {
  try {
    // Read the GPX file as text
    const text = await gpxFile.text();

    // Parse the GPX XML
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(text, "text/xml"); //parse the GPX file as XML. If the file is not well-formed XML, 
    // this will not throw an error but will instead produce a document containing a <parsererror> element

    // DOMParser signals malformed XML via a <parsererror> element
    if (xmlDoc.querySelector("parsererror")) {
      return null;
    }

    //extract the first track point (trkpt) or waypoint (wpt) from the GPX file and read its latitude and longitude attributes.
    const firstPoint =
      xmlDoc.querySelector("trkpt") ?? xmlDoc.querySelector("wpt");

    if (!firstPoint) { //if there are no track points or waypoints in the GPX file, we cannot extract coordinates, so we return null
      return null;
    }

    // Get the lat and lon attributes from the first point
    const latRaw = firstPoint.getAttribute("lat");
    const lonRaw = firstPoint.getAttribute("lon");

    if (!latRaw || !lonRaw) {
      return null;
    }

    //parse the latitude and longitude values
    const lat = parseFloat(latRaw);
    const lon = parseFloat(lonRaw);

    if (isNaN(lat) || isNaN(lon)) {
      return null;
    }

    if (lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      return null; // coordinate values out of range
    }

    //return if it passed all checks
    return { lat, lon };
  } catch {
    return null;
  }
};
