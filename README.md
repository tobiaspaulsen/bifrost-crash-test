# bifrost-crash-test

Tests that a crashing commit doesn't replace a working app on Bifrost. The page shows which version serves.

Version 4 fails to build: `npm install` can't find a dependency that doesn't exist on npm.

Version 5 builds and starts, but listens on port 3000 instead of `PORT`, so it never answers.

Version 6 works again, so the next version has a live one to fall back to.

Version 7 starts and listens on `PORT`, but answers 500 on every request, so verify's probe through the gateway fails it and version 6 keeps the traffic.
