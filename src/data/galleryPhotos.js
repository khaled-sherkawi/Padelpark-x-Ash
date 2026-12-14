// "Tap to see your picture" strip: visitor photos, each with its own tilt and place along the strip
// image = the crop shown on the strip, large = the bigger photo shown when it is tapped (both exported from the Figma file)
// x = centre of the photo from the left of the 1440px design, tilt in degrees (negative = turned anticlockwise)
export const GALLERY_PHOTOS = [
  { id: 'g1', image: 'gallery/visitor-photo-1.jpg', large: 'gallery/visitor-photo-1-large.jpg', x: 488.5, tilt: -10.2 },
  { id: 'g2', image: 'gallery/visitor-photo-2.jpg', large: 'gallery/visitor-photo-2-large.jpg', x: 297.2, tilt: -5.7, y: 1.5 },
  { id: 'g3', image: 'gallery/visitor-photo-1.jpg', large: 'gallery/visitor-photo-1-large.jpg', x: 877.5, tilt: -10.2 },
  { id: 'g4', image: 'gallery/visitor-photo-1.jpg', large: 'gallery/visitor-photo-1-large.jpg', x: 1253.6, tilt: -10.2 },
  { id: 'g5', image: 'gallery/visitor-photo-1.jpg', large: 'gallery/visitor-photo-1-large.jpg', x: 960.6, tilt: -10.2 },
  { id: 'g6', image: 'gallery/visitor-photo-3.jpg', large: 'gallery/visitor-photo-3-large.jpg', x: 716.7, tilt: -7.2, y: 4.5 },
  { id: 'g7', image: 'gallery/visitor-photo-4.jpg', large: 'gallery/visitor-photo-3-large.jpg', x: 173.3, tilt: 12.7, y: 3, height: 156.7 },
  { id: 'g8', image: 'gallery/visitor-photo-5.jpg', large: 'gallery/visitor-photo-5-large.jpg', x: 593.4, tilt: 7.1, y: 6.3, width: 123.9, height: 156.8 },
  { id: 'g9', image: 'gallery/visitor-photo-5.jpg', large: 'gallery/visitor-photo-5-large.jpg', x: 1049.6, tilt: 7.1, y: 6.3, width: 123.9, height: 156.8 },
  { id: 'g10', image: 'gallery/visitor-photo-6.jpg', large: 'gallery/visitor-photo-6-large.jpg', x: 395.4, tilt: 4.3, y: 6.3 },
  { id: 'g11', image: 'gallery/visitor-photo-6.jpg', large: 'gallery/visitor-photo-6-large.jpg', x: 803.2, tilt: 4.3, y: 6.3 },
  { id: 'g12', image: 'gallery/visitor-photo-6.jpg', large: 'gallery/visitor-photo-6-large.jpg', x: 1145.9, tilt: 4.3, y: 6.3 },
]
