#!/bin/bash
# Peti dogfood — backup config kritikal VPS ke R2 (state.db mingguan).
set -uo pipefail
export PATH=/usr/local/bin:/usr/bin:/bin
export PETI_URL=https://peti.sanasini.link
LOG=/root/peti/backup.log
ts() { date '+%F %T'; }

OUT=$(node /root/peti/cli/peti.mjs push \
  /root/peti/README.md /root/peti/src /root/peti/cli /root/peti/wrangler.toml \
  /usr/local/nginx/conf/vhost/peti.sanasini.link.conf 2>&1)
echo "$(ts) harian: $OUT" >> "$LOG"

if [ "$(date +%u)" = "7" ]; then
  cp /root/.hermes/state.db /tmp/peti-state.db 2>/dev/null
  OUT2=$(node /root/peti/cli/peti.mjs push /tmp/peti-state.db 2>&1)
  echo "$(ts) mingguan: $OUT2" >> "$LOG"
  rm -f /tmp/peti-state.db
fi

tail -100 "$LOG" > "$LOG.tmp" && mv "$LOG.tmp" "$LOG"
