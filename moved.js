/* The lessons moved from / to /education/ in December 2026. This keeps old links working, down to the stop. */
{
  const { pathname: path, search, hash } = location;
  const old = /^\/(approach|apps|cheatsheet|cloud-native|data|degrees|field|glossary|images|linux|map-servers|project|rack|range-requests|resources|ship|sql|stacks|tools)(\/|$)/;
  if (old.test(path)) location.replace('/education' + path + search + hash);
  else if (/^\/gis\/?$/.test(path) || (path === '/' && hash)) location.replace('/education/' + hash);
}
