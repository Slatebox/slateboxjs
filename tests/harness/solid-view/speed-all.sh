#!/bin/bash
# speed-all.sh <json file>: every row of docs' table (speed.mjs), each in a run of its own so that one that fails takes nothing with it
cd "$(dirname "$0")/../../.." || exit 1
for d in ${DEVICES:-strong laptop4 laptop4-nochip phone4 phone6 phone6-nochip}; do for s in ${SLATES:-real:20 real:200 real:1000 talk-system talk-roadmap talk-part}; do
  # a talk stays flat where nothing but the processor can draw (the app's liftLoader.mjs)
  case $s-$d in talk-*-nochip) continue;; esac
  perl -e 'alarm shift; exec @ARGV' 240 node tests/harness/solid-view/speed.mjs "$s" "$d" "$1" || echo "{\"slate\":\"$s\",\"device\":\"$d\",\"failed\":\"stopped\"}" >> "$1"
done; done
