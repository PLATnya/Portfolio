export const soundcloudArtist = {
  name: 'General Bin',
  href: 'https://soundcloud.com/general-bin',
};

const player = (kind: 'tracks' | 'playlists', id: string) =>
  `https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/${kind}/soundcloud%253A${kind}%253A${id}&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true`;

export const soundcloudEmbeds = [
  {
    title: 'Long',
    embedSrc: player('tracks', '2452448985'),
    href: 'https://soundcloud.com/general-bin/long',
    height: 166,
  },
  {
    title: 'Breath',
    embedSrc: player('playlists', '2099275135'),
    href: 'https://soundcloud.com/general-bin/sets/breath',
    height: 450,
  },
];

export interface Video {
  id: string;
  title: string;
  description: string;
  status?: string;
}

export const videoSections: { id: string; title: string; videos: Video[] }[] = [
  {
    id: 'fear-of-faith',
    title: 'FEAR OF FAITH - Sound Design/Music',
    videos: [
      {
        id: '3Cm40RSh4Rs',
        title: 'Intro Cinematic',
        description:
          'Original music, sound design and timing for the intro cinematic. The score was composed to picture, with every hit, transition and effect synced to the edit to carry the story beats.',
        status: 'work in progress',
      },
      {
        id: 'YQPcrUi88bs',
        title: 'Gameplay Capture',
        description:
          'In-game footage featuring most of the sound design, audio engineering and ambient music I made for the game. Listen for the background music, monster sounds, environment ambience and item sounds, all mixed together to build tension during play.',
        status: 'work in progress',
      },
    ],
  },
  { id: 'audio-design', title: 'Audio Design', videos: [] },
];
