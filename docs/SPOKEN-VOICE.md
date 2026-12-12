# Spoken voice

Voice Seed is about **written** voice. A spoken voice (text to speech, cloning) is a separate job
with its own risks, and this repo holds no audio.

## Rules

1. **No audio here.** No recordings, voice profiles or generated speech. A voice sample is biometric data.
2. **Describe it.** A card may say "low alto, unhurried". It never links to a recording.
3. **Ask first.** Clone a voice only with that person's recorded consent.
4. **Say it is AI** when you publish generated speech.

## Tools

The app's license does not cover what a voice model says. The **model weights** have their own.

| Tool | What it is | Code | Weights | Public or paid use |
|---|---|---|---|---|
| [VoiceStudio](https://github.com/debpalash/VoiceStudio) | Local app that runs the models | AGPL-3.0 | Per model | Depends on the model |
| [VoxCPM2](https://huggingface.co/openbmb/VoxCPM2) | Designs a voice from a description, or clones one | Apache-2.0 | Apache-2.0 | Yes |
| [OmniVoice](https://huggingface.co/k2-fsa/OmniVoice) | Voice from tags, or cloned | Apache-2.0 | CC-BY-NC | No, private auditions only |

Last checked 2026-09-30. Read the model card before you publish.

## Design a voice

1. Write a one-line brief on the character's card.
2. Paste it into your tool as the description. Some models read only simple tags such as age and pitch.
3. Save the take you like inside the tool, and note only its name on the card.

In VoiceStudio 0.5.6, a saved designed voice copies its sample line. To get a different speaker,
change the sample line and save again; changing the seed does nothing.

## Clean a recording before you clone it

A model copies every click and hiss it hears, so restore the recording first. These need Python
with `numpy`, plus `ffmpeg`.

| Script | Does |
|---|---|
| `scripts/restore-voice-clip.py` | Removes clicks, pops, hiss and harsh S sounds, then levels it. `--analyze` prints measurements. |
| `scripts/build-voice-reference.py` | Joins clean clips into one reference under 20 seconds, with its transcript. |
| `scripts/normalize-clone-renders.py` | Sets every result to the same loudness, for a fair comparison. |

The reference text must match the audio exactly. Keep recordings and results outside this repo.

This repo links to these tools and copies none of their code, so Voice Seed stays MIT.
