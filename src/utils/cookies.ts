export const cookies = {
  set: (name: string, value: string, days = 7) => {
    const expire = new Date(Date.now() + days * 86400000).toUTCString;
    document.cookie = `${name}=${value}; expires=${expire}; path=/`;
  },
  get: (name: string) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name} =`);
    if (parts.length === 2) return parts.pop()?.split(";").shift();
  },
  remove: (name: string) => {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
  },
};
