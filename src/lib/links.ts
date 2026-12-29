/** Public destinations, taken from the project repositories. */
export const links = {
  github: "https://github.com/Polityra",
  website: "https://github.com/Polityra/Polityra-Org",
  atlas: "https://github.com/Polityra/Polityra-Atlas",
  studio: "https://github.com/Polityra/Polityra-Studio",
  chat: "https://dsc.gg/polityra",
  atlasEmail: "mailto:polityraatlas@gmail.com",
};

/** A file on the default branch of a repository. */
export const file = (repo: string, path: string) => `${repo}/blob/HEAD/${path}`;
