#!/bin/sh
# Uso: . ci/env.sh <dev|prod>
# dev  -> rama feature/**  -> web 3000 (usa API en 3001)
# prod -> rama release/**  -> web 4000 (usa API en 4001)
case "$1" in
  dev)  export WEB_PORT=3000; export API_PORT=3001 ;;
  prod) export WEB_PORT=4000; export API_PORT=4001 ;;
  *) echo "Uso: $0 <dev|prod>"; exit 1 ;;
esac
# Si Jenkins corre en otro equipo, defina HOST_IP (IP/dominio visible por el navegador)
export COMPOSE_PROJECT_NAME="taller-web-$1"
