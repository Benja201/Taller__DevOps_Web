#!/bin/sh
set -e
. ci/env.sh "$1"
docker compose up -d --force-recreate
echo "Web ($1) desplegada en el puerto $WEB_PORT"
