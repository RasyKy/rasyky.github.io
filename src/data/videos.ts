import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Project, Video } from './projects';

// the videos of a project whose files really exist in public/ (checked at build time)
export function playableVideos(project: Project): Video[] {
  const has = (url: string) => existsSync(join(process.cwd(), 'public', url));
  return (project.videos ?? []).filter((v) => has(v.src) && has(v.poster));
}
