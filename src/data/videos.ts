import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { LargeImage, Project, Video } from './projects';

// the videos of a project whose files really exist in public/ (checked at build time)
export function playableVideos(project: Project): Video[] {
  const has = (url: string) => existsSync(join(process.cwd(), 'public', url));
  return (project.videos ?? []).filter((v) => has(v.src) && has(v.poster));
}

// the larger image of a project, if its file exists in public/
export function playableImage(project: Project): LargeImage | undefined {
  const img = project.image;
  return img && existsSync(join(process.cwd(), 'public', img.src)) ? img : undefined;
}

// every enlarged picture of a project whose file exists in public/ (the main one first)
export function playableImages(project: Project): LargeImage[] {
  const has = (url: string) => existsSync(join(process.cwd(), 'public', url));
  return [project.image, ...(project.moreImages ?? [])].filter((i): i is LargeImage => !!i && has(i.src));
}
