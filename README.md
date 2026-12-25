# Flip 7 odds

A one-page guide to the mathematics of the card game Flip 7, for flip7.conlin.io.

- `public/index.html`: the whole site. No build step.
- `wrangler.jsonc`: Cloudflare Worker `flip7`, which serves `public/` at flip7.conlin.io.
- `analysis/`: the code behind the page's numbers.

## Deploying

Connect this repository to a Cloudflare Worker named `flip7`, with production branch `main`, no build command, and deploy command `npx wrangler deploy`. After that, each push to `main` deploys the site.

## Reproducing the numbers

```sh
cd analysis
node strategy.js      # best stopping points, chance of reaching a score
node flip-three.js    # Flip Three bust chances
node statistics.js    # survival odds, spread of round scores
g++ -O3 sim.cpp -o sim && ./sim   # multiplayer win rates
```

An unofficial fan guide, not connected with the publisher of Flip 7.
