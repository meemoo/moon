# meemoo/moon

It's an image of the moon now, available at
[/moon.jpg](https://moon.meemoo.org/moon.jpg).

It is proxied from
[NASA's servers](https://svs.gsfc.nasa.gov/gallery/moonphase/). They have a good
interface for exploring.

<img src="https://moon.meemoo.org/moon.jpg" />

Optional query parameters:

- `date`: an ISO date or time, e.g.
  [`?date=2027-03-15T12:00Z`](https://moon.meemoo.org/moon.jpg?date=2027-03-15T12:00Z).
  Defaults to now. Paths are available for 2022–2027.
- `hemisphere`: `northern` (default) or `southern`, for the south-up view, e.g.
  [`?hemisphere=southern`](https://moon.meemoo.org/moon.jpg?hemisphere=southern).

## Adding a new year

Add the year's northern and southern frame paths to `moon_info` in
[`moon.js`](moon.js). The paths come from NASA's "Moon Phase and Libration, YYYY"
pages (north-up and south-up).

The frame number is calculated, not looked up. The code assumes NASA renders one
frame per hour of the UTC year: `moon.0001` is Jan 1 00:00, and the last frame is
8760, or 8784 in leap years. That has held for 2022–2027. If NASA changes the
frame rate or count for a future year, `getMoonImageURLs` will need a per-year
override.

Earlier homage: https://observablehq.com/@forresto/the-moon-now

## _MOONHANCE_

So now I can make my app idea to enhance cameraphone moon photos.

![Meemoo.org screenshot showing visual programming interface compositing the moon image with a blurry moon photo.](https://imagedelivery.net/iHX6Ovru0O7AjmyT5yZRoA/a095ee44-712f-4403-c46d-a305994df600/public)

[_MOONHANCE_ app prototype in Meemoo](https://app.meemoo.org/#gist/44386bed2213c93d038f3fe987591840).
