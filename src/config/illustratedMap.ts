/** Percentage positions (x, y) on the illustrated explore-area map image */
export interface IllustratedMapHotspot {
  pinId: string;
  /** Horizontal center of the pin icon, 0 = left edge, 100 = right edge */
  x: number;
  /** Vertical center of the pin icon, 0 = top edge, 100 = bottom edge */
  y: number;
}

export const illustratedMapImage = '/images/explore-area-map.png';

/**
 * Click target positions for the illustrated map.
 *
 * How to adjust:
 * 1. Open /explore-the-area?mapDebug=1 in the browser — hotspots show as circles.
 * 2. Edit x/y below until each circle sits on the pin icon in the artwork.
 * 3. x moves left (0) ↔ right (100); y moves up (0) ↔ down (100).
 * 4. Remove ?mapDebug=1 when done.
 */
// Coordinates calibrated from annotated reference map (diff vs clean artwork).
// House, Boat Launch, Old World Wisconsin, Alpine Valley, and MKE were verified in-browser.
export const illustratedMapHotspots: IllustratedMapHotspot[] = [
  { pinId: 'island-view-lane', x: 51, y: 54 },
  { pinId: 'boat-launch', x: 51, y: 47 },
  { pinId: 'eagle-springs-golf', x: 43, y: 53 },
  { pinId: 'eagle-springs-lake', x: 47, y: 51 },
  { pinId: 'lulu-lake', x: 45, y: 68 },
  { pinId: 'snowmobile', x: 50, y: 73 },
  { pinId: 'old-world-wisconsin', x: 27, y: 26 },
  { pinId: 'mcmiller', x: 15, y: 38 },
  { pinId: 'john-muir-emma-carlin', x: 15, y: 60 },
  { pinId: 'madison', x: 9, y: 80 },
  { pinId: 'lulu-preserve', x: 34, y: 60 },
  { pinId: 'alpine-valley', x: 43, y: 87 },
  { pinId: 'kettle-moraine', x: 57, y: 67 },
  { pinId: 'mukwonago-park', x: 70, y: 36 },
  { pinId: 'mukwonago', x: 77, y: 38 },
  { pinId: 'milwaukee', x: 86, y: 44 },
  { pinId: 'lapham-peak', x: 56, y: 5 },
  { pinId: 'lions-den-gorge', x: 83, y: 18 },
];
