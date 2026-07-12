#!/usr/bin/env sh
# -*- mode: sh -*-
MAVEN_PROJECTBASEDIR="$(cd "$(dirname "$0")" && pwd)"
exec java -jar "$MAVEN_PROJECTBASEDIR/.mvn/wrapper/maven-wrapper.jar" "$@"
