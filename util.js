function toNetscapeCookie(c) {
  return [
    c.domain,
    c.hostOnly ? "FALSE" : "TRUE",
    c.path,
    c.secure ? "TRUE" : "FALSE",
    c.expirationDate ? Math.floor(c.expirationDate) : 0,
    c.name,
    c.value
  ].join("\t");
}
