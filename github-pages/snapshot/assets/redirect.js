'use strict';
const target = new URL(document.querySelector('main a').href);
target.search = location.search;
if (!target.hash) target.hash = location.hash;
location.replace(target.href);
