#!/bin/sh
set -e

# Replace environment variables in the built files if needed
# This allows runtime configuration of the frontend

echo "Starting nginx..."
exec "$@"
