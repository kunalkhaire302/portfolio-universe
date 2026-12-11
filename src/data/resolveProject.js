import projects from './projects.json';

export default function resolveProject(pathname) {
  const match = /^\/projects\/([a-z0-9-]+)\/?$/.exec(pathname);
  return match && projects.find((project) => project.slug === match[1]);
}
