/**
 * Some embedded previews drop the URL #hash when loading a page. Entry links therefore also
 * carry the route in the query string (?p=2b&venue=...); turn it back into the hash route.
 */
const search = new URLSearchParams(window.location.search);
const page = search.get("p");
if (page && !/^#\/?\w/.test(window.location.hash)) {
  search.delete("p");
  const rest = search.toString();
  history.replaceState(null, "", `${window.location.pathname}#/${page}${rest ? `?${rest}` : ""}`);
}
