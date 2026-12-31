# Tank paint shops

Paint five historical tanks in 3D, in the browser: **https://hitsujioyaji-cpu.github.io/tank-paint-shops/**

- [Renault FT-17](https://hitsujioyaji-cpu.github.io/tank-paint-shops/ft17/): The French light tank of 1917, with a one-man turret.
- [Type 89](https://hitsujioyaji-cpu.github.io/tank-paint-shops/type89/): The Japanese medium tank of the 1930s, with its crew room and engine.
- [Panzer I](https://hitsujioyaji-cpu.github.io/tank-paint-shops/panzer1/): The small German training tank that went to war in 1939.
- [T-26](https://hitsujioyaji-cpu.github.io/tank-paint-shops/t26/): The Soviet light tank of 1933, as sent to Spain.
- [CV-33](https://hitsujioyaji-cpu.github.io/tank-paint-shops/cv33/): The Italian two-man tankette with twin machine guns.

Colours, generated camouflage, markings, chips, mud and streaks, ready-made designs with notes, saved pictures, and links that carry a design. Nothing is uploaded.

## Run it on your own computer

With Python installed, run `python -m http.server 8196 --bind 127.0.0.1 --directory docs` and open http://localhost:8196. You need a browser with WebGL 2.

## How it is built

Plain JavaScript modules and [three.js](https://threejs.org), no build step. In each tank's folder: `data.js` holds the colours and designs, `materials.js` the paint shader, `stage.js` the lighting, `app.js` the page.

## Licence and credits

Code and models are under the [MIT licence](LICENSE). three.js is included under its own MIT licence (`docs/vendor/THREE_LICENSE.txt`).

The tanks were modelled from photos: shapes are close but not exact, much of the insides is estimated, and shades are matched by eye. Markings are shown for their history only.
