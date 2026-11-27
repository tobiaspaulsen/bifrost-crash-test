# bifrost-crash-test

Tests that a crashing commit doesn't replace a working app on Bifrost. The page shows which version serves.

Version 4 fails to build: `npm install` can't find a dependency that doesn't exist on npm.

Version 5 builds and starts, but listens on port 3000 instead of `PORT`, so it never answers.
