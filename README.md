# Backcountry

A backcountry snowboard game about the part before the trick: finding the spot and building the jump.

**[Play it here](https://chipchopchop.github.io/Backcountry/)** (runs in the browser, phone or computer, nothing to install)

![A marmot leans on his shovel while a monkey gets sent over the kicker](preview.gif)

I've snowboarded most of my life, and my favorite part was never the park. It was hiking around, finding a spot that needed a jump, and building it. That's about 70% of a good jump, so that's what this game is about.

## What you do

You start at a chalet. Build a jump out back while you wait for the heli.

1. **Fly.** Take the heli over real mountains, built from USGS laser scans. A piece of Carson Peak comes with the game, June, Mammoth, Whitney, Shasta, the Tetons and a few more load when you fly there, and you can pick any other mountain in the country off a globe. See a face you like? Drop in and it loads full size.
2. **Scout.** Look around for a spot that wants a jump: a gully, a step-up, a hip. Or skip that and ride from the top.
3. **Build.** Dig, pile and pack the snow with a shovel, from above or on foot in first person.
4. **Send it.** Watch someone else hit it, or ride it yourself with spins, flips and grabs.
5. **Film it.** Replay the run from any camera, or set down a tripod.

There is also a snowmobile. Ride one out to a mountain any time, and in a storm it is the only way out, because the heli stays down.

## The crew

Nine other people live in the chalet and they do not wait for you. They build their own jumps, hit yours, take photos and decide what goes on the wall, fall out and make up, and fly out to the mountains on your map for an hour or a whole day. If they build something out there, it is really there: look for the flag. Sometimes they ask you along. They take the sleds out too, two to a sled.

Ask up to two of them to come with you. Once you are out there they do what they feel like: help you dig, build their own jump next to yours, hit either one, take pictures, or ride down with you.

There is a book on the table. Sit down and read it. Everybody has a page: what they wrote that day, and what the others say about them. What happened lately, what is going around, and every jump that got built are in there too. The **Buddy** tab opens the same book.

Anybody can move out from their page, and anybody can be asked back. You can also hand somebody the notebook: they forget who they are every seven days and write everything down to find out again.

Storms come in, and some of them stay. When one does, people get tired of being inside, and now and then somebody does something dumb about it. If a friend does not come back, go look for them. After a night out there it takes three of you.

There are a few more things out there that nobody is going to tell you about. Listen to the snow, follow the tracks, and read the book.

## Controls

**Computer**

| | |
|---|---|
| Ride | A D steer, S brake, W tuck |
| Jump | Hold Space to load, hold an arrow to wind up a spin or flip, let go at the lip |
| Grabs | W nose, S tail, A method, D indy, Q mute, E stalefish |
| On foot | F to get down there, W A S D to walk, hold the mouse to work, 3 to 7 change tools |
| Sled | G to get on, W gas, A D lean, S brakes, Space hops |
| Go again | R |
| Tripod | T |
| Snowball | B, from anywhere |
| Use something | E, when a button shows up |
| Heli | W A S D flies, left and right arrows turn, up and down arrows climb and drop, Enter drops in |

**Phone**

Two sticks, and both of them ride: sideways to lean and turn, up to go, back to brake. Double tap a stick to pop. For a spin, hold the second tap, pull away from the way you want to go, then whip it across and let go at the lip. In the air, touch a stick to grab: left stick is the left arm, right stick is the right. In the heli, the right stick flies and the left one climbs and turns. The full list is in the game, in the **More** tab.

## Put it on your phone

Open the game link in Chrome, then press **Put it on your home screen** in the **More** tab, or pick **Add to Home screen** from Chrome's menu. On an iPhone it is Share, then **Add to Home Screen**, in Safari. It gets its own icon, opens without the browser around it, and works with no signal after the first visit. New mountains still need one.

## Make your own

**A rider.** Inside the chalet, look at the coats by the door and pick **Redesign your character**. That opens Body Forge with whoever you are right now. Change anything, set how they stand on a board in the **Animate** tab, then press **Send to game** and **Open game**. They ride the way they stand in Body Forge, whether you are riding them or they are out there on their own. Everybody has a riding style of their own to begin with, and yours replaces it.

A rider with the same name takes over from the old one: same person, same friends, new body. That goes for the originals too, and for the pilot (name the file Green parka), and the **Buddy** tab has a button that puts the original back. You can also load a rider file there.

**A real mountain.** Look at the map on the chalet wall and pick **Find a mountain**, or open Terra Forge and press **Find a real mountain**. You get a globe. Zoom in, or type a name, until the square sits on the mountain you want, then press **Ride this one**. Terra Forge gets the laser scan of the ground from the USGS and the real trees from the Forest Service map and the aerial photo, picks the best ways down, puts snow on it and hands it to the game. If there are chairlifts there, the runs start from those. It takes somewhere between half a minute and a couple of minutes, depending on how busy the USGS is. United States only, because that is where the scans are.

Press **Change it first** instead if you want to add bumps, carve gullies or change the forest before you ride it.

**A made up mountain.** Turn a picture into a mountain in Terra Forge, or start from random hills, name it, and press **Send to game**.

Either way it is pinned to the map when you get back. If the game opens without it, which happens in some phone file viewers, press **Save the file** in Terra Forge and **Load file** in the game's **Mountain** tab.

Only the finished rider or mountain goes to the game, and it all stays in your browser.

## Your jumps stay

Everything you build is still there next time you play, at the chalet and out on the mountains. Every snowfall leaves a light dusting on the jumps you are not standing on. **Clean snow, start over here** flattens one for good.

## Try this first

Do the four steps at the chalet, then get in the heli and find something steep. Don't want to fly? Open the **Mountain** tab and pick one of the Carson Peak runs. Press **Show me some terrain** until something looks good. Press **Choose a spot**, then **Mark spot**, tap where the lip should go, then press **Build here**. Press **Walk** to get down there with the shovel, build up the lip, then press **Send it** and stand there while somebody goes over your head.

## Files

- `index.html`: the game
- `body.html`: Body Forge, the character maker
- `terra.html`: Terra Forge, the mountain finder and maker
- `manifest.json`, `sw.js`, `icon-180.png`, `icon-192.png`, `icon-512.png`: what makes it an app on a phone
- `cover.png`, `preview.gif`, `icon.png`: pictures for this page
- `three.min.js`: [three.js](https://threejs.org) r128, MIT license

## Found a bug?

Open an [issue](https://github.com/chipchopchop/Backcountry/issues) and say what phone or computer you're on. A screenshot helps a lot.

Made by NC TTS.
