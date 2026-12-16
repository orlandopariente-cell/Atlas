#!/bin/bash
# Baixa as imagens de tools/imagens-pendentes.txt para img/_novas/ (para revisar antes de usar).
# O Wikimedia limita robôs: se der erro 429, espere e rode de novo. Depois, reduza com: python build/img_prep.py img/_novas/x.jpg img/<conto>/x.jpg.
cd "$(dirname "$0")/.."; mkdir -p img/_novas
UA="AtlasInterativoEdu/1.0 (personal educational map; low volume)"
grep -v '^#' tools/imagens-pendentes.txt | while read n u; do
  [ -z "$n" ] && continue; [ -s img/_novas/$n.jpg ] && { echo "já tenho $n"; continue; }
  c=$(curl -sL -A "$UA" -o img/_novas/$n.tmp -w "%{http_code}" "$u")
  if [ "$c" = 200 ]; then mv img/_novas/$n.tmp img/_novas/$n.jpg; echo "ok $n"; else rm -f img/_novas/$n.tmp; echo "falhou $n (HTTP $c)"; fi
  sleep 20
done
