#Requires -Version 5.1
param(
  [string] $RemoteUrl = ''
)

$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot

function Invoke-Git {
  param([Parameter(Mandatory = $true)][string[]] $Args)
  Write-Host ("`n> git " + ($Args -join ' ')) -ForegroundColor DarkGray
  & git @Args
  if ($LASTEXITCODE -ne 0) {
    throw "git exited with code $LASTEXITCODE"
  }
}

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Error 'Git not found. Install Git for Windows, then reopen the terminal.'
  exit 1
}

if (-not (Test-Path -LiteralPath '.git')) {
  Write-Host 'git init' -ForegroundColor Cyan
  Invoke-Git @('init')
}

Invoke-Git @('add', '-A')
$porcelain = (& git status --porcelain)
if ([string]::IsNullOrWhiteSpace($porcelain)) {
  Write-Host ''
  Write-Host 'No changes to commit.' -ForegroundColor Yellow
}
else {
  Write-Host ''
  Write-Host 'git commit ...' -ForegroundColor Cyan
  try {
    Invoke-Git @('commit', '-m', 'chore: portfolio site (React + Vite + Tailwind)')
  }
  catch {
    Write-Host ''
    Write-Host 'Commit failed. If Git asks who you are, run:' -ForegroundColor Red
    Write-Host '  git config --global user.name "kaka"' -ForegroundColor Yellow
    Write-Host '  git config --global user.email "you@example.com"' -ForegroundColor Yellow
    Write-Host 'Then run this script again.' -ForegroundColor Red
    throw
  }
}

Invoke-Git @('branch', '-M', 'main')

$hasOrigin = [bool](& git remote 2>$null | Where-Object { $_ -eq 'origin' })

if ([string]::IsNullOrWhiteSpace($RemoteUrl)) {
  Write-Host ''
  Write-Host 'Next steps:' -ForegroundColor Green
  Write-Host '  1) On GitHub: New repository -> Create (empty repo, no README is OK).'
  Write-Host '  2) Copy the repo HTTPS URL, for example:'
  Write-Host '     https://github.com/USERNAME/REPO.git'
  Write-Host '  3) Run ONE line (replace with your real URL, keep the quotes):'
  Write-Host '     .\PUSH_TO_GITHUB.ps1 -RemoteUrl "https://github.com/USERNAME/REPO.git"'
  Write-Host ''
  Write-Host 'Do NOT paste angle brackets like less-than or greater-than into PowerShell.' -ForegroundColor Yellow
  exit 0
}

if ($hasOrigin) {
  Write-Host ''
  Write-Host 'Updating origin...' -ForegroundColor Cyan
  Invoke-Git @('remote', 'set-url', 'origin', $RemoteUrl)
}
else {
  Write-Host ''
  Write-Host 'Adding origin...' -ForegroundColor Cyan
  Invoke-Git @('remote', 'add', 'origin', $RemoteUrl)
}

Write-Host ''
Write-Host 'git push -u origin main (sign-in may appear)...' -ForegroundColor Cyan
Invoke-Git @('push', '-u', 'origin', 'main')
Write-Host ''
Write-Host 'Done.' -ForegroundColor Green
