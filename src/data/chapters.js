export const chapters = [
  ['home', 'Introduction'],
  ['about', 'Engineering journey'],
  ['skills', 'Technical DNA'],
  ['projects', 'Selected work'],
  ['engineering', 'Inside my engineering'],
  ['experience', 'Experience'],
  ['certifications', 'Beyond the code'],
  ['value', 'What I bring'],
  ['contact', 'Next chapter'],
];

export function rememberMode(mode) {
  try {
    localStorage.setItem('kunal.mode', mode);
  } catch {
    /* Storage is optional. */
  }
}

export function prefersRecruiter() {
  try {
    return localStorage.getItem('kunal.mode') === 'recruiter';
  } catch {
    return false;
  }
}
