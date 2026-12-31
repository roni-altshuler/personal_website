// Only prefixed recovery documents include this script. Their destination
// is a fixed relative path, never a URL taken from the query or fragment.
'use strict';
const canonicalRoute = new URL(document.currentScript.dataset.route, location.href);
canonicalRoute.search = location.search;
canonicalRoute.hash = location.hash;
location.replace(canonicalRoute.href);
