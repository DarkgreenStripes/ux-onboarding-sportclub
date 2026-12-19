#!/usr/bin/env bash
set -euo pipefail
ROOT="/home/sara/Documentos/Proyecto predeterminado/UserStories_Project/Ghegoiu_Sara"
STORY="$ROOT/stories/01-club-owner-first-login/2-wireframes"
WORK="$STORY/.work"
CLI=(flatpak run --command=figcraft-cli ai.storyteller.figcraft)

for v in v1 v2 v3; do
  node "$WORK/build_storyboard_01_v17.js" "$v" "$WORK/script-$v.json" "$WORK/ids-$v.json" "$WORK/cmds-$v.json" > "$WORK/gen-$v.log"
  "${CLI[@]}" run "$WORK/script-$v.json" --out "$WORK/sb-$v.figcraft" > "$WORK/run-$v.log"
  "${CLI[@]}" render "$WORK/sb-$v.figcraft" --out "$WORK/story-$v.png" --scale 1 > "$WORK/render-$v.log"
  cp "$WORK/story-$v.png" "$STORY/iterations/$v.png"
done

cp "$WORK/sb-v3.figcraft" "$STORY/final/storyboard.figcraft"
cp "$WORK/story-v3.png" "$STORY/final/storyboard.png"

for id in S1 E1 S2 E2 S3 S4 E4 S5; do
  "${CLI[@]}" export "$STORY/final/storyboard.figcraft" --node "$id" --out "$STORY/final/$id.png" --scale 1 > "$WORK/export-$id.log"
done

echo 'OK · v1/v2/v3, storyboard y 8 exports en stories/01-club-owner-first-login/2-wireframes/'
