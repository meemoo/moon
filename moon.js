/**
 * Source: https://observablehq.com/@forresto/the-moon-now
 *
 * Alternate API worth looking at, returns JSON with image paths and more moon info...
 * https://svs.gsfc.nasa.gov/api/dialamoon/2025-10-10T23:00
 */

export const HOUR_MS = 60 * 60 * 1000;

export function getMoonImageURLs(date = new Date(), southern = false) {
  const moon_domain = "https://svs.gsfc.nasa.gov";
  const moon_year = date.getUTCFullYear();

  const moon_info = {
    2022: {
      northern: {
        jpg: "/vis/a000000/a004900/a004955/frames/730x730_1x1_30p/",
        tif: "/vis/a000000/a004900/a004955/frames/5760x3240_16x9_30p/plain/",
      },
      southern: {
        jpg: "/vis/a000000/a004900/a004956/frames/730x730_1x1_30p/",
        tif: "/vis/a000000/a004900/a004956/frames/5760x3240_16x9_30p/plain/",
      },
    },
    2023: {
      northern: {
        jpg: "/vis/a000000/a005000/a005048/frames/730x730_1x1_30p/",
        tif: "/vis/a000000/a005000/a005048/frames/5760x3240_16x9_30p/plain/",
      },
      southern: {
        jpg: "/vis/a000000/a005000/a005049/frames/730x730_1x1_30p/",
        tif: "/vis/a000000/a005000/a005049/frames/5760x3240_16x9_30p/plain/",
      },
    },
    2024: {
      northern: {
        jpg: "/vis/a000000/a005100/a005187/frames/730x730_1x1_30p/",
        tif: "/vis/a000000/a005100/a005187/frames/5760x3240_16x9_30p/plain/",
      },
      southern: {
        jpg: "/vis/a000000/a005100/a005188/frames/730x730_1x1_30p/",
        tif: "/vis/a000000/a005100/a005188/frames/5760x3240_16x9_30p/plain/",
      },
    },
    2025: {
      northern: {
        jpg: "/vis/a000000/a005400/a005415/frames/730x730_1x1_30p/",
        tif: "/vis/a000000/a005400/a005415/frames/5760x3240_16x9_30p/plain/",
      },
      southern: {
        jpg: "/vis/a000000/a005400/a005416/frames/730x730_1x1_30p/",
        tif: "/vis/a000000/a005400/a005416/frames/5760x3240_16x9_30p/plain/",
      },
    },
    2026: {
      northern: {
        jpg: "/vis/a000000/a005500/a005587/frames/730x730_1x1_30p/",
        tif: "/vis/a000000/a005500/a005587/frames/5760x3240_16x9_30p/plain/",
      },
      southern: {
        jpg: "/vis/a000000/a005500/a005588/frames/730x730_1x1_30p/",
        tif: "/vis/a000000/a005500/a005588/frames/5760x3240_16x9_30p/plain/",
      },
    },
    2027: {
      northern: {
        jpg: "/vis/a000000/a005600/a005691/frames/730x730_1x1_30p/",
        tif: "/vis/a000000/a005600/a005691/frames/5760x3240_16x9_30p/plain/",
      },
      southern: {
        jpg: "/vis/a000000/a005600/a005692/frames/730x730_1x1_30p/",
        tif: "/vis/a000000/a005600/a005692/frames/5760x3240_16x9_30p/plain/",
      },
    },
  };

  if (!moon_info[moon_year]) {
    throw new RangeError(
      "We only have image paths for 2022-2027 for now. See NASA's site for images back to 2011: https://svs.gsfc.nasa.gov/gallery/moonphase/",
    );
  }

  // NASA renders one frame per hour of the (UTC) year, starting at frame 1
  // for Jan 1 00:00. The frame number is the rounded number of hours since the
  // start of the year, clamped to the last frame (8760, or 8784 in leap years).
  const janone = Date.UTC(moon_year, 0, 1);
  const nextjanone = Date.UTC(moon_year + 1, 0, 1);
  const moon_nimages = (nextjanone - janone) / HOUR_MS;
  const moon_imagenum = Math.min(1 + Math.round((date.getTime() - janone) / HOUR_MS), moon_nimages);

  const filename = "moon." + String(moon_imagenum).padStart(4, "0");
  const paths = moon_info[moon_year][southern ? "southern" : "northern"];

  return {
    jpg: moon_domain + paths.jpg + filename + ".jpg",
    tif: moon_domain + paths.tif + filename + ".tif",
  };
}
