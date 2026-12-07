#!/bin/bash
# Seasonal event coverage: copy a genuine save, set the DEVICE date into each season's window, and play one day
# with the same automated player (taps and drags only). The save itself is never edited.
# usage: run-seasons.sh <profileToCopy> <outRoot> <year>
SRC=$1; OUT=$2; Y=${3:-2027}
for d in "$Y-03-24T07:00:00 blossom" "$Y-06-24T07:00:00 regatta" "$Y-09-25T07:00:00 harvest"; do
  set -- $d; mkdir -p $OUT; P=$OUT/prof-$2; rm -rf $P; cp -r $SRC $P; rm -f $P/SingletonLock; mkdir -p $OUT/$2
  NODE_PATH=$(npm root -g) node "$(dirname "$0")/autoplayer.js" http://localhost:8123/index.html $P $OUT/$2 $1 99 1 > $OUT/$2/stdout.txt 2>&1
done
