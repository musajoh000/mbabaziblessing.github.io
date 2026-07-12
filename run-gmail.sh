#!/usr/bin/env sh
set -e

if [ -z "$EMAIL_RECIPIENT" ]; then
  echo "ERROR: EMAIL_RECIPIENT is not set."
  echo "Usage: EMAIL_RECIPIENT=you@example.com ./run-gmail.sh"
  exit 1
fi

echo "Building project..."
./mvnw clean package

echo "Running Gmail sample for $EMAIL_RECIPIENT..."
./mvnw exec:java -Dexec.mainClass="com.bless.gmail.Main"
