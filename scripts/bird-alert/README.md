# Unseen bird alert

Every 6 hours, this finds New Jersey birds that were recently reported on eBird
and that Irene has not seen yet, or has seen but not photographed. A widget in the Claude app for iPhone shows them.

1. A scheduled Claude task runs `find.mjs`.
2. `find.mjs` reads the state list (`hobbies/bird-watching/nj-state-list.js`), the
   bird log in Supabase, and recent reports from the eBird API.
3. The task publishes the result to the private widget, and the iPhone picks it up.

At the top of the widget:

- **Distance:** takes the search from 10 to 20 to 50 miles around Princeton.
- **House:** shows private places too. They are off at first, and never on the map.
- **Slider:** binoculars for birds not seen yet, camera for all birds without a photo,
  seen or not. The rules are the website's: `life_list` means photographed, and
  `seen_species` means seen without a photo.

The color of a dot is the distance from Princeton, from red for the
closest bird in the list to violet for the farthest. The list has the same order. If the bird log or eBird can't be read, the script
stops with an error and the widget keeps its last list.

## Why a scheduled Claude task

GitHub Pages can't run jobs or keep secrets. GitHub Actions and Supabase functions
can, but they can't publish to a private Claude widget. They would have to put the
eBird results at a public address, which eBird's data terms don't allow for raw data.

## Try it

Node 22 or later, nothing to install.

```sh
node scripts/bird-alert/find.mjs --sample      # made-up data, no key needed
node --test scripts/bird-alert/match.test.mjs
```

## Setup

1. Request a free key at https://ebird.org/api/keygen.
2. In the Claude project's cloud environment, save the key under **Network secrets**
   for the host `api.ebird.org`, in the header `x-ebirdapitoken`. If that section is
   missing, add an environment variable named `EBIRD_API_KEY` instead. Never put the
   key in this repository or in a chat.
3. In the same settings, allow `api.ebird.org` and `nojlkerunjeddcffuvbs.supabase.co`.
4. Merge this folder to `main`, because the task runs the copy there.
5. Ask Claude to publish the widget and create the scheduled task (`widget/`), then add
   the widget from the Claude app. It needs iOS 26.4 or later.

## Choices in `config.json`

These are guesses. Change them freely.

| Setting | Value | Meaning |
| --- | --- | --- |
| `region` | `US-NJ` | The eBird region to search. Reports outside New Jersey are left out at every distance. |
| `center` | 40.349, -74.659 | Where the distance is measured from: Princeton. |
| `radii` | 10, 20, 50 | The distances in miles. The widget's button has the same three (`RADII` in `widget/widget.js`). |
| `area` | Princeton | The name shown on the widget when there is no bird. |
| `daysBack` | 2 | How recent a report must be. |
| `includeUnconfirmed` | true | Rare birds start out unconfirmed. The widget marks them with "?" or "unconfirmed". |
| `maxBirds` | 40 | The most birds in each list at each distance, closest first. The count on the widget is of all. |
| `repeatDays` | 3 | How many days to count repeat reports in. |

The widget's map is drawn for about 50 miles around Princeton. If you move `center`
far, ask Claude to redraw it. Roads, water and the county line come from the US Census Bureau
(TIGERweb, public domain), and the coast from its data in the `us-atlas` package. Private places are never put on the map.

A bird reported at the same place on more than one of the 3 days up to its latest report
gets a 🔁 with the number of days, such as "🔁 2". eBird's lists have each bird once for a
place and a day, so this counts days, not checklists.

eBird allows 500 requests an hour, so the script asks slowly, one species at a time, and
stops counting repeats at 400. A run takes about a minute. Several runs in one hour can
reach the limit.

Escaped and domestic birds are left out, and so are reports not identified to one species.

## eBird's terms

The [API terms](https://www.birds.cornell.edu/home/ebird-api-terms-of-use/) allow
non-commercial use, ask for credit to eBird.org, and tie the key to one account. This
job is personal, credits eBird, links to each checklist, and keeps the results private.
Keep it that way: don't share the key, publish the results, or use them commercially.
