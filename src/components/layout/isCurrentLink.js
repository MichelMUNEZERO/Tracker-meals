// True when `href` is the page being shown. A link with a #part (like
// /scanner#todays-scans) must match the hash too, and a plain link only counts
// when no link in `links` matches the hash more exactly.
export function isCurrentLink(href, links) {
  const { pathname, hash } = window.location
  const here = `${pathname}${hash}`
  if (href === here) return true
  return href === pathname && !links.some((link) => link.href === here)
}
