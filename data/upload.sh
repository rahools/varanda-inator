#!/bin/bash
# Upload web files to SPIFFS

# Build the web app first
cd web
npm run build
cd ..

# Copy files to data folder
mkdir -p data/web
cp web/dist/index.html data/web/
cp web/dist/assets/* data/web/

# Upload to SPIFFS
pio run --target uploadfs

echo "Web files uploaded to SPIFFS!"