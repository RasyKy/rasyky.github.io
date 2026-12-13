import { existsSync } from 'node:fs';
import { basename, join } from 'node:path';
import meta from './video-meta.json';
import type { Project } from './projects';

export interface PlayableVideo {
  label: string;
  src: string;
  poster: string;
  ratio: number; // width / height, so the page can reserve the right shape before anything loads
}

const info = meta as Record<string, { width: number; height: number }>;

// the videos of a project whose files really exist in public/ (checked at build time)
export function playableVideos(project: Project): PlayableVideo[] {
  const has = (url: string) => existsSync(join(process.cwd(), 'public', url));
  return (project.videos ?? [])
    .filter((v) => has(v.src) && has(v.poster))
    .map((v) => {
      const m = info[basename(v.src, '.mp4')];
      return { ...v, ratio: m ? m.width / m.height : 16 / 9 };
    });
}
