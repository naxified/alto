// Photos and video used across the site. Photos from Unsplash, video from Pexels (free licence).
export const MEDIA = {
  "farmer-smile": "/images/media/farmer-smile.jpg",
  "farm-rows": "/images/media/farm-rows.jpg",
  "hands-pick": "/images/media/hands-pick.jpg",
  "roaster-beans": "/images/media/roaster-beans.jpg",
  "pour-into-mug": "/images/media/pour-into-mug.jpg",
  "pourover-kettle": "/images/media/pourover-kettle.jpg",
  "pourover-chemex": "/images/media/pourover-chemex.jpg",
  "cold-brew-jar": "/images/media/cold-brew-jar.jpg",
  "espresso-tools": "/images/media/espresso-tools.jpg",
  "beans-dark": "/images/media/beans-dark-full.jpg",
  "v-roaster": "/videos/v-roaster.mp4",
  "v-roaster-poster": "/images/media/v-roaster-poster.jpg",
} as const;

export type MediaKey = keyof typeof MEDIA;

/** Single roasted beans cut out on transparent backgrounds, for the floating bean layers. */
export const bean = (n: number) => `/images/media/bean-${n}.webp`;
