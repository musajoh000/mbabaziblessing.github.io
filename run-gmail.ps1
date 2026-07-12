param(
  [Parameter(Mandatory=$false)]
  [string]$Recipient
)

if (-not $Recipient -and -not $env:EMAIL_RECIPIENT) {
  Write-Host "ERROR: EMAIL_RECIPIENT is not set."
  Write-Host "Usage: .\run-gmail.ps1 -Recipient you@example.com"
  Write-Host "Or set environment variable: $env:EMAIL_RECIPIENT = 'you@example.com'"
  exit 1
}

if ($Recipient) {
  $env:EMAIL_RECIPIENT = $Recipient
}

Write-Host "Building project..."
.\mvnw.cmd clean package

Write-Host "Running Gmail sample for $env:EMAIL_RECIPIENT..."
.\mvnw.cmd exec:java -Dexec.mainClass="com.bless.gmail.Main"
