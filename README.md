# Domino DZ

Algerian dominoes in the browser for 2, 3 or 4 players, with no accounts. Live at https://play-domino-dz.netlify.app

## Run it

There is no build step.

```bash
npm start
```

Tables opened locally use the same live relay as the real site. To keep your tests apart, change the `NS` value in `public/index.html` while you work, and don't commit that change.

## Test it

```bash
npm install
npx playwright install chromium
npm test
```

The tests play full rounds in real browsers against a relay on your own machine.

## How it is put together

Everything is in `public/index.html`: styles, page, then one script.

| Part of the script | What it does |
| --- | --- |
| `netRoom` | Sends each player's state through two public MQTT brokers at once |
| rules (`deal`, `act`, `finish`, `nextRound`, `bot`) | The game itself, with no page code |
| sync (`tick`, `hear`, `commit`) | Everyone holds the newest state. The first seated person present runs the table, so it survives someone leaving |
| `valid` | Checks state from other players. Update it when you add a field to the state |
| `arm`, `layout`, `drawBoard` | Places the tiles. A tile's place depends only on those before it, so placed tiles never move |
| `draw` | Everything else on screen |

`public/mqtt.min.js` is [MQTT.js](https://github.com/mqttjs/MQTT.js) (MIT licence), unmodified.

## Limits

- Hands travel through public brokers, so a technical player could read them. Don't play for money.
- Text from other players is untrusted: pass it through `esc` or `textContent`.

## Deploying

Netlify publishes `public/` when `main` changes.
