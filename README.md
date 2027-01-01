# Jobava Studio 1.3.0

A standalone React PWA for the supplied Jobava London Collection. It uses its own local storage and a service worker scoped to the installation directory. It does not connect to Chess Desk or to a chess account.

## Board animations in 1.3.0

Open Studio settings → Board animations. On a phone, open the top menu first. Choose a style to preview game #164. Tap Preview to play it again. This short sequence uses the current board colours and never changes your last game, exercises or review scores.

| Style | Movement | Capture |
| --- | --- | --- |
| Dash + Impact (default) | Quick dash with a short light trail | Ring and particle burst |
| Glide | Smooth slide | Soft fade |
| Dash | Quick dash with a short light trail | Expanding ring |
| Impact | Afterimages and a short trail | Ring and particle burst |

Speed controls how quickly pieces travel. Choose Slow, Normal or Fast. Intensity controls the strength of the effects. Choose Subtle, Balanced or Bold. Autoplay speed separately determines the interval between moves in replay.

All boards use these settings. Knights lift as they move. Check pulses around the king and mate gives a stronger cue. An attempted alternative in Guess the move gets an amber ring. Try again returns the pieces. Dragging uses the landing effect without replaying the drag. Long jumps in a replay go directly to the selected position.

Preferences save automatically in this browser and travel with your JSON backup. Board animations and the Animations switch in Appearance control the same option. Switching it off keeps the chosen style. Your device’s reduced motion preference takes priority. Existing backups without animation options use Dash + Impact at Normal speed and Balanced intensity, keeping the original on/off setting.

## Changes in 1.2.1

- Notes, bookmarks, reviews and imported games merge across tabs. If two tabs change the same note during an edit, look under Notes for the other version.
- Restore checks the record before replacement. Use Restore previous copy in Studio settings to return to the state saved immediately before the last restore. If startup cannot read your record, download the original bytes on the recovery screen before restoring a known good backup.
- My weaknesses lists updated exercises you previously attempted. Revisit them there. Earlier scores remain part of your history because earlier versions did not store which move you chose.
- Defensive Lab uses the recommended lines in the annotations. The eight tied Position Trainer questions accept either leader. The continuation and Replay game follow your choice. Tactical trainer exercise 50 now shows the finish through checkmate.
- Spaced review loads due cards when an idle session becomes ready. A practice retry keeps the reviewed count. Returning from a game replay keeps your current comparison. Reselecting the exercise later starts with the move hidden.
- Opening explorer counts one first visit per game for each position. Routes retains later visits. Filters include excluded games in the appropriate variations. My weaknesses retains the branch you played and uses game details to distinguish identical move sequences.
- The progress bar counts exercises. Replay labels unusual source scores separately and verifies immediate checkmates on the board. The analysis board pauses Auto reply on repetition. Claim the draw or select Continue analysis.
- Offline ready checks the cached file list. When files are missing, reconnect and use Check offline files in settings. Local licence files open online and offline.

## Guess the move in 1.2

Try the 522 White-to-move exercises. A match measures whether you predicted the game move. A different move can be equally good or better.

- The amber branch marker shows your move. The answer stays hidden until you match it or choose Reveal move. Try again returns the pieces to the starting position. Hint gives a clue, then Show piece marks the starting square. An illegal move never counts as a guess.
- The first attempt sets the review schedule. An unaided match increases the interval. A miss, a hint followed by a match, or a reveal schedules a review in ten minutes. Retries inside this exercise leave that result intact.
- Stockfish 18 Lite analyses the resulting positions locally to depth 14. The displayed scores are from White’s perspective. The numerical difference is an estimate in pawn units. Scores within 0.35 are described as similar. A mate score or a drawn terminal position is shown separately. These are short searches, and deeper analysis can change the result.
- Switch between Your move and Game move after revealing. The former plays an engine variation. The latter follows the source game. Tap an earlier attempt to compare it, then use Play, the arrow controls or left and right keyboard arrows to follow the continuation. On small screens the controls appear just under the board.
- The first 13 exercises include custom teaching notes. Other exercises describe moves, including captures and checks, with short source notes or the reply. The engine comparison still works without a network after the offline files are cached.
- A green check marks a match. A blue book marks a reveal. Use Appearance to disable animations. The system reduced-motion setting also applies.

## Appearance and navigation

- Use the palette icon to preview Midnight, Evergreen, Copper, Amethyst, Bordeaux, Paper, Nordic or Sea glass. Choose Match theme to coordinate board colours, or set a preferred board separately. Select Apply theme to save. Escape or Close discards the preview. Coordinates, move previews and animation can be turned off independently.
- Press Ctrl+K or Command+K to switch tools. On phones, the bottom navigation offers five frequent destinations and the top menu opens the full list.
- Hover over a move or focus it with the keyboard to preview an arrow. Click a column heading to sort. The first six moves are shown initially. Expand to see the rest. Score is White’s percentage of points from the sample.
- Use Model games, Bookmarks and My notes to revisit positions in Game academy. Search #2 for an exact game. Drag the replay slider to jump, or choose an autoplay speed. Set a default in Studio settings.
- Follow your deck progress and practise a missed move with Try again. This practice retry keeps the original review time and attempt count.

## Upgrading

Export a backup in Studio settings first. Close older tabs and installed copies so that an older version cannot overwrite newer progress. Replace the built files at the same address. Open the app online and reload once the service worker has updated. In Studio settings check that About this edition shows 1.3.0 and wait for Offline ready. Existing device progress and board choices are preserved in the same browser profile and origin. To switch device or address, restore the JSON backup. A new installation defaults to Midnight. Existing installations retain their chosen board, with an independent theme. This release continues to include all 700 records.

## First session

1. In Opening explorer, select e6, then Nb5. Compare Na6 and Bb4+. Select a move in the notation to step back. Routes shows alternative move orders leading to the same board.
2. In Game academy, choose 13 model games. Open game #2, jump to the rook lift using the study prompt and calculate White’s move. The left and right arrow keys step through a game. Select a suggested alternative to replay that variation, then return to the main line.
3. Start Guess the move. Tap a piece and a target or drag the piece. After answering, use the line buttons to replay the continuation. Check the initial position or your own idea in Stockfish. Set Auto reply to play a side against the local engine. Turn it off for free analysis.
4. Use Spaced review to revisit missed or assisted attempts in 10 minutes. Unaided matches advance through 1, 3, 7, 14 and 30 days. Opening an exercise again from a deck also updates its schedule.
5. In My weaknesses paste or upload your own games as White. Separate multiple PGNs with standard Event headers. Compare your choices with the sample and verify unfamiliar moves in Stockfish. This tracks rarity and recall, not automatic engine blunder scores.
6. Export a backup in Studio settings before switching browsers, changing site addresses or clearing storage. Each browser or installation may have separate progress.

## The collection

The supplied PGN contains 700 records. All can be viewed and individually downloaded. Source PGN includes the full original annotations, including nested variations. The replay panel exposes main-line notes, first-level alternatives and available source evaluations. Source evaluations and live Stockfish calculations are separate.

The explorer uses the first 16 full moves from 522 records reaching the same position after White’s third move. The filter excludes all groups with repeated main lines, known mate conflicts, the shorter copy of #433 and games outside that position, including the early Qxb2 branch. The sample includes bot games and is not representative of general winning chances. Short surnames are grouped for six commonly repeated player names. The 846 exercises comprise 522 move predictions, 54 finishing tactics, 9 sacrifices, 105 defensive lessons and 156 recurring positions. A match is a training target and may not be the only strong move. Mate in one accepts any immediate checkmate.

## Running and installing

The ready-built package can be served as static files over HTTPS at a site root or subfolder. Extract the files so index.html and sw.js are at the hosting root of this app. Opening index.html directly from disk will not work. To preview on a PC with Python installed, run `python -m http.server 8080` inside the built folder and open http://localhost:8080. For Android, open the HTTPS site in Chrome and use Install app or Add to Home screen. For iOS, use Safari’s Share menu. Wait for Offline ready before disconnecting. The first launch downloads roughly 15 MB before compression.

Both ZIPs include the supplied game archive and annotations. Use private hosting for personal study. A public deployment makes these records publicly downloadable. Keep private exports outside the published directory.

## React source package

Use Node 22.12+ or 24. Run `npm ci`, then `npm run dev` for development. Run `npm run build` to generate dist, including the offline worker. Use `npm run preview` to test that production build. Run `npx playwright install chromium` then `npm test` after building. Set CHROME_BIN to use an installed Chromium executable. The browser checks use a local /jobava/ subdirectory with disposable profiles. They simulate disconnection, missing cache entries, clock changes, a second tab, damaged data and recovery. The data checks verify legal continuations, original branch counts and every answer set for the 156 Position Trainer cards. The prepared archive is already included. To regenerate from the original collection only, install Python chess 2.1.0, put just the original PGN in upload/, and run parse.py followed by prepare.py from the project root. The exclusions and exercise IDs refer to this specific file order.

## Credits

The archive is based on the user-supplied The Jobava London Collection 700 Games 2025.pgn. Original event, attribution and source tags are retained. Stockfish.js 18 Lite single-threaded is an unmodified local Web Worker from npm stockfish 18.0.8. See GPL.txt and licenses.txt in the build or public folder for third-party credits and the corresponding source link. The engine is separate from the application.
