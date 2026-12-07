## 7. Audio, Music, and Immersion — score N/A (not heard)

I could not hear any audio in this environment, so everything below comes from source inspection [S]. The score is N/A and its weight is redistributed (section 12).

**What exists [S].**
- No audio files ship with the game. All sound is synthesized at runtime with the Web Audio API: oscillator "voices", a music-box timbre, a harp, pads, filtered noise and bells, through a generated reverb tail ("a small warm room"), a master gain of 2.4 and a dynamics compressor used as a limiter.
- **Music:** two procedural songs. A daytime tune (`SONG`) and an evening tune (`EVE`, 72 bpm, music box and harp) switch automatically at dusk and night by the device clock ("the music follows the town's sky"). Each repetition varies the arrangement over three passes (harmony, octave-up melody). Music stops when the app is hidden and resumes on return. It starts only after the first tap, as browsers require.
- **Sound effects:** about 50 named effects keyed to actions, including spawn, merge, combo, lucky, gold, build, restored, street, level, deliver, train, coin, till, crow, fire/splash, storm/thunder, parcel, flask, wheel, sell, shed, and vehicles (bike, bus, car, van, tractor).
- Separate toggles for sound effects and music in the menu, plus a haptics toggle in the native build.

**Risks a listening test should check (on a real iPhone and Android phone, speaker and headphones):**
1. Loudness and clipping. The master gain is 2.4 into a compressor, so check that rapid merge combos don't pump or distort and that levels match other apps.
2. Listener fatigue. Only two songs, so check loop length and whether the day tune becomes grating after 20+ minutes. Sessions in the automated run often lasted 20–30 in-game minutes.
3. Whether synthesized timbres sound "chiptune-cheap" next to the warm painted art. This is the biggest presentation risk.
4. Spawn and merge sounds on rapid repetition. The core loop fires them hundreds of times a session.
5. Silent-switch behaviour on iOS, ducking under other audio, and resuming after a phone call.
6. Whether the dusk transition between songs is smooth.
7. Performance of the scheduler (a 120 ms interval) on low-end Android with the screen busy.

**Opportunity.** A short licensed or commissioned acoustic score (fiddle, upright piano, harmonica), with a stinger for each restored building and street, would match the period setting far better than synthesis, at a modest cost in download size.
