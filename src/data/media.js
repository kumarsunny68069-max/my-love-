/**
 * OUR LITTLE UNIVERSE — Cinema, Gallery, Voice Notes & Music Configuration
 *
 * All 3 of your videos and the 35mm filmstrip photos are connected below!
 * Voice notes remain ready whenever you drop MP3/M4A recordings into /public/memories/audio/.
 */

export const MUSIC_CONFIG = {
  title: 'Our Wish',
  artist: 'Our Little Universe',
  src: '/music/our-wish.mp3',
  defaultVolume: 0.72,
};

export const VIDEO_REELS = [
  { id: 'reel-01', number: '01', title: 'Memory Reel 01', subtitle: 'Tap play to watch', videoSrc: '/memories/videos/reel-01.mp4' },
  { id: 'reel-02', number: '02', title: 'Memory Reel 02', subtitle: 'Tap play to watch', videoSrc: '/memories/videos/reel-02.mp4' },
  { id: 'reel-03', number: '03', title: 'Memory Reel 03', subtitle: 'Tap play to watch', videoSrc: '/memories/videos/reel-03.mp4' },
  { id: 'reel-04', number: '04', title: 'Memory Reel 04', subtitle: 'Tap play to watch', videoSrc: '/memories/videos/reel-04.mp4' },
  { id: 'reel-05', number: '05', title: 'Memory Reel 05', subtitle: 'Tap play to watch', videoSrc: '/memories/videos/reel-05.mp4' },
  { id: 'reel-06', number: '06', title: 'Memory Reel 06', subtitle: 'Tap play to watch', videoSrc: '/memories/videos/reel-06.mp4' },
  { id: 'reel-07', number: '07', title: 'Memory Reel 07', subtitle: 'Tap play to watch', videoSrc: '/memories/videos/reel-07.mp4' },
  { id: 'reel-08', number: '08', title: 'Memory Reel 08', subtitle: 'Tap play to watch', videoSrc: '/memories/videos/reel-08.mp4' },
  { id: 'reel-09', number: '09', title: 'Memory Reel 09', subtitle: 'Tap play to watch', videoSrc: '/memories/videos/reel-09.mp4' },
  { id: 'reel-10', number: '10', title: 'Memory Reel 10', subtitle: 'Tap play to watch', videoSrc: '/memories/videos/reel-10.mp4' },
  { id: 'reel-11', number: '11', title: 'Memory Reel 11', subtitle: 'Tap play to watch', videoSrc: '/memories/videos/reel-11.mp4' },
  { id: 'reel-12', number: '12', title: 'Memory Reel 12', subtitle: 'Tap play to watch', videoSrc: '/memories/videos/reel-12.mp4?v=2' },
  { id: 'reel-13', number: '13', title: 'Memory Reel 13', subtitle: 'Tap play to watch', videoSrc: '/memories/videos/reel-13.mp4' },
  { id: 'reel-14', number: '14', title: 'Memory Reel 14', subtitle: 'Tap play to watch', videoSrc: '/memories/videos/reel-14.mp4' },
  { id: 'reel-15', number: '15', title: 'Memory Reel 15', subtitle: 'Tap play to watch', videoSrc: '/memories/videos/reel-15.mp4' },
  { id: 'reel-16', number: '16', title: 'Memory Reel 16', subtitle: 'Tap play to watch', videoSrc: '/memories/videos/reel-16.mp4' },
];

// Keep backwards-compatible export just in case
export const FEATURED_FILM = VIDEO_REELS[0];
export const VIDEO_CLIPS = VIDEO_REELS.slice(1);

export const FILMSTRIP_PHOTOS = [
  { id: 'fs-01', frame: '01A', title: 'Frame 01', caption: 'Tap arrows to browse the roll.', photo: '/memories/photos/IMG_8121.JPG' },
  { id: 'fs-02', frame: '02A', title: 'Frame 02', caption: 'Captured in our little cinema.', photo: '/memories/photos/IMG_8125.JPG' },
  { id: 'fs-03', frame: '03A', title: 'Frame 03', caption: 'One more favourite snapshot.', photo: '/memories/photos/IMG_8127.JPG' },
  { id: 'fs-04', frame: '04A', title: 'Frame 04', caption: 'Saved for whenever we look back.', photo: '/memories/photos/IMG_8128.JPG' },
  { id: 'fs-05', frame: '05A', title: 'Frame 05', caption: 'Straight from the 2026 roll.', photo: '/memories/photos/IMG_8129.JPG' },
  { id: 'fs-06', frame: '06A', title: 'Frame 06', caption: 'Flowers & sunshine · Dec 9.', photo: '/memories/photos/IMG_7726.jpg' },
  { id: 'fs-07', frame: '07A', title: 'Frame 07', caption: 'Mountain skies · Oct 19.', photo: '/memories/photos/IMG-20261019-WA0056.jpg' },
  { id: 'fs-08', frame: '08A', title: 'Frame 08', caption: 'Evening together · Dec 9.', photo: '/memories/photos/IMG_7838.jpg' },
  { id: 'fs-09', frame: '09A', title: 'Frame 09', caption: 'December frame · Dec 14.', photo: '/memories/photos/IMG-20261214-WA0024.jpeg' },
];

export const VOICE_NOTES = [
  {
    id: 'vn-01',
    title: 'Voice Note 01 — A New Year Message',
    description: 'Record a 20–40s personal note and save to /public/memories/audio/note-01.mp3',
    duration: '0:30',
    audioSrc: null,
    slotLabel: 'note-01.mp3',
  },
  {
    id: 'vn-02',
    title: 'Voice Note 02 — Why You Mean So Much',
    description: 'Replace with /memories/audio/note-02.mp3 in src/data/media.js',
    duration: '0:45',
    audioSrc: null,
    slotLabel: 'note-02.mp3',
  },
];

// ── Special Chapter: Her Little Things (13 photos + 5 clips) ─────────────────
export const HER_PHOTOS = [
  { id: 'her-01', photo: '/her-things/her-01.jpg', label: '01', note: 'For my puchuuu ❤️' },
  { id: 'her-02', photo: '/her-things/her-02.jpg', label: '02', note: 'Little keepsake 02' },
  { id: 'her-03', photo: '/her-things/her-03.jpg', label: '03', note: 'Meri chuklupukluuu 🥹' },
  { id: 'her-04', photo: '/her-things/her-04.jpg', label: '04', note: 'Little keepsake 04' },
  { id: 'her-05', photo: '/her-things/her-05.jpg', label: '05', note: 'Soft moments ✨' },
  { id: 'her-06', photo: '/her-things/her-06.jpg', label: '06', note: 'Cute little details 🫶🏻' },
  { id: 'her-07', photo: '/her-things/her-07.jpg', label: '07', note: 'Oye tamuuuuu ❤️' },
  { id: 'her-08', photo: '/her-things/her-08.jpg', label: '08', note: 'Little keepsake 08' },
  { id: 'her-09', photo: '/her-things/her-09.jpg', label: '09', note: 'Meri cutuuuuuuu 🥹' },
  { id: 'her-10', photo: '/her-things/her-10.jpg', label: '10', note: 'I love youuuuuuu ❤️' },
  { id: 'her-11', photo: '/her-things/her-11.jpg', label: '11', note: 'Little keepsake 11' },
  { id: 'her-12', photo: '/her-things/her-12.jpg', label: '12', note: 'Always kept close ✨' },
  { id: 'her-13', photo: '/her-things/her-13.jpg', label: '13', note: 'Flowers & tiny hands 🫶🏻' },
];

export const HER_VIDEOS = [
  { id: 'hv-01', title: 'Clip 01', sub: 'Her Little World', videoSrc: '/her-things/her-clip-01.mp4' },
  { id: 'hv-02', title: 'Clip 02', sub: 'Her Little World', videoSrc: '/her-things/her-clip-02.mp4' },
  { id: 'hv-03', title: 'Clip 03', sub: 'Her Little World', videoSrc: '/her-things/her-clip-03.mp4' },
  { id: 'hv-04', title: 'Clip 04', sub: 'Her Little World', videoSrc: '/her-things/her-clip-04.mp4' },
  { id: 'hv-05', title: 'Clip 05', sub: 'Her Little World', videoSrc: '/her-things/her-clip-05.mp4' },
];
