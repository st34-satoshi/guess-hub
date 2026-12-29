#!/bin/sh
set -eu
mkdir -p dist
cp index.html robots.txt sitemap.xml dist/
cp -R schools dist/
