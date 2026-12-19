#!/usr/bin/env bash
set -euo pipefail
STORY="/home/sara/Documentos/Proyecto predeterminado/UserStories_Project/Ghegoiu_Sara/stories/02-user-crud/2-wireframes"
WORK="$STORY/.work"
CLI=(flatpak run --command=figcraft-cli ai.storyteller.figcraft)

python3 "$WORK/rebuild_iterations_02.py"

for v in v1 v2 v3; do
  "${CLI[@]}" render "$WORK/sb-02-rebuild-$v.figcraft" \
    --out "$WORK/rebuild-$v.png" --scale 1 > "$WORK/render-rebuild-$v.log"
  cp "$WORK/rebuild-$v.png" "$STORY/iterations/$v.png"
done

cp "$WORK/sb-02-rebuild-v3.figcraft" "$STORY/final/storyboard.figcraft"
cp "$WORK/rebuild-v3.png" "$STORY/final/storyboard.png"

for id in S1 S2 S3 E1 S4 S5 S6 S7 S8; do
  "${CLI[@]}" export "$STORY/final/storyboard.figcraft" --node "$id" \
    --out "$STORY/final/$id.png" --scale 1 > "$WORK/export-rebuild-$id.log"
done

echo 'OK · v1/v2/v3, storyboard y 9 PNG por ID regenerados'
