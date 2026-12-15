# Submission checklist — make.fun "Make the best spot the difference game"

- Bounty: https://make.fun/bounty/best-spot-the-difference-game-20261215-0400
- **Deadline: 2026-12-16 12:00 Asia/Shanghai** (2026-12-16 04:00 UTC)
- Prize pool noted at research time: $100 USDC, top 50 paid.
- Status: game built and tested locally only. Nothing registered, published,
  or submitted yet — the steps below need the account owner's confirmation.

## Done locally

- [x] Complete game in `game/` (3 levels, 10/12/12 differences, mouse +
      keyboard, hints, timer, score, sound, win screen), fully offline.
- [x] `vendor/makefun-game.ts` copied byte-for-byte from the official kit
      starter (kit downloads publicly from
      `https://make.fun/c/best-spot-the-difference-game-20261215-0400/kit`,
      no account needed for the download itself).
- [x] `main.ts` at repo root imports `buildDossier` from the vendored
      library and copies `game/` + `screenshots/` to the output folder.
- [x] 4 real screenshots in `screenshots/` (each under the 256 KiB cap),
      staged via `shots.json`.
- [x] MIT `LICENSE`, `README.md`.
- [x] `MAKEFUN_OUTPUT_DIR=out node main.ts` run locally; `out/dossier.json`
      written without refusals.

## Still needed before submitting (owner action)

- [ ] Create a **public GitHub repository**, push this folder, note the
      full 40-character commit SHA on a branch. Everything the entry runs
      must be tracked at that commit (watch out for a global `.gitignore`
      swallowing `vendor/`).
- [ ] Create/confirm a **make.fun account** and a **Solana wallet** for the
      USDC payout. Never share the wallet's recovery phrase or private key
      with anyone, including an AI. Confirm China-mainland eligibility for
      claiming before investing more time — the public terms did not state
      it explicitly.
- [ ] Build the **transcript bundle** with the kit CLI
      (`node cli/makefun.mjs bundle`, run from inside the unpacked kit),
      covering every session that built the entry, with personal details
      redacted via `--redact` as the requirements describe. Run the kit's
      `check` command on the bundle and the entry before submitting.
- [ ] Submit repo URL + commit SHA + bundle before the deadline, then fix
      anything the checks reject and resubmit while entries are open.
- [ ] If it places: claim the USDC reward to your own wallet once results
      are posted.
