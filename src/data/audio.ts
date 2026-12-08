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

export const videoSections: { id: string; title: string; videoIds: string[] }[] = [
  { id: 'fear-of-faith', title: 'FEAR OF FAITH - Sound Design/Music', videoIds: ['3Cm40RSh4Rs', 'YQPcrUi88bs'] },
  { id: 'audio-design', title: 'Audio Design', videoIds: [] },
];
