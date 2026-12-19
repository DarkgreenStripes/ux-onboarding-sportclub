#!/usr/bin/env bash
set -euo pipefail
STORY="/home/sara/Documentos/Proyecto predeterminado/UserStories_Project/Ghegoiu_Sara/stories/02-user-crud/2-wireframes"
WORK="$STORY/.work"
CLI=(flatpak run --command=figcraft-cli ai.storyteller.figcraft)

for v in v1 v2 v3; do
  node "$WORK/build_storyboard_02_final.js" "$v" "$WORK/script-02f-$v.json" \
    "$WORK/ids-02f-$v.json" "$WORK/cmds-02f-$v.json" > "$WORK/gen-02f-$v.log"
  "${CLI[@]}" run "$WORK/script-02f-$v.json" --out "$WORK/sb-02f-$v.figcraft" > "$WORK/run-02f-$v.log"
  "${CLI[@]}" render "$WORK/sb-02f-$v.figcraft" --out "$WORK/story-02f-$v.png" --scale 1 > "$WORK/render-02f-$v.log"
  cp "$WORK/story-02f-$v.png" "$STORY/iterations/$v.png"
done

cp "$WORK/sb-02f-v3.figcraft" "$STORY/final/storyboard.figcraft"
cp "$WORK/story-02f-v3.png" "$STORY/final/storyboard.png"

for id in S1 S2 S3 E1 S4 S5 S6 S7 S8; do
  "${CLI[@]}" export "$STORY/final/storyboard.figcraft" --node "$id" \
    --out "$STORY/final/$id.png" --scale 1 > "$WORK/export-02f-$id.log"
done

echo 'OK · v1/v2/v3, storyboard y 9 exports en stories/02-user-crud/2-wireframes/'
