# Starts the Medicine experiment: a local Elasticsearch, then the search page. Ctrl+C stops the page and Elasticsearch.
#   .\start.ps1            open http://127.0.0.1:8200
#   .\start.ps1 -Compare   measure both searches and stop
param([switch]$Compare)
$ErrorActionPreference = 'Stop'
$es = "$env:USERPROFILE\develop\elastic\elasticsearch-9.6.0"
$dart = "$env:USERPROFILE\develop\flutter\bin\cache\dart-sdk\bin\dart.exe"
$secret = "$env:USERPROFILE\develop\elastic\password.txt"
foreach ($f in "$es\bin\elasticsearch.bat", $dart) { if (-not (Test-Path $f)) { throw "Not found: $f" } }
$env:ES_JAVA_HOME = "$es\jdk"
# Java's own socket file does not work in the AppData Temp folder, so it gets a folder here.
$tmp = "$es\tmp"
New-Item -ItemType Directory -Force $tmp | Out-Null
$env:ES_TMPDIR = $tmp
$env:ES_JAVA_OPTS = "-Xms512m -Xmx512m `"-Djdk.net.unixdomain.tmpdir=$($tmp.Replace('\','/'))`""
Copy-Item "$PSScriptRoot\elasticsearch.yml" "$es\config\elasticsearch.yml" -Force
if (-not (Test-Path $secret)) {
  $b = New-Object byte[] 24
  [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b)
  $key = -join ($b | ForEach-Object { $_.ToString('x2') })
  if (-not (Test-Path "$es\config\elasticsearch.keystore")) { & "$es\bin\elasticsearch-keystore.bat" create | Out-Null }
  [IO.File]::WriteAllText("$secret.new", $key)
  # From the file, because PowerShell adds hidden characters when it passes text on.
  $add = Start-Process "$es\bin\elasticsearch-keystore.bat" 'add -x -f bootstrap.password' -RedirectStandardInput "$secret.new" -WindowStyle Hidden -Wait -PassThru
  if ($add.ExitCode -ne 0) { throw 'The password could not be stored.' }
  Move-Item "$secret.new" $secret
}
$env:MEDICINE_ELASTIC_PASSWORD = [IO.File]::ReadAllText($secret).Trim()
$login = @{ Authorization = 'Basic ' + [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes("elastic:$env:MEDICINE_ELASTIC_PASSWORD")) }
function Test-Elastic { try { (Invoke-RestMethod 'http://127.0.0.1:9200' -Headers $login -TimeoutSec 3).cluster_name -eq 'medicine' } catch { if ([int]$_.Exception.Response.StatusCode -eq 401) { $script:refused++ }; $false } }
$refused = 0
$mine = $null
if (-not (Test-Elastic)) {
  Write-Host 'Starting Elasticsearch. This can take a minute.'
  $mine = Start-Process "$es\bin\elasticsearch.bat" -WindowStyle Hidden -PassThru -RedirectStandardOutput "$es\logs-start.txt" -RedirectStandardError "$es\logs-error.txt"
  $until = (Get-Date).AddMinutes(4)
  while (-not (Test-Elastic)) {
    if ($mine.HasExited -or $refused -gt 10 -or (Get-Date) -gt $until) { if (-not $mine.HasExited) { taskkill /PID $mine.Id /T /F | Out-Null }; throw "Elasticsearch did not start, or refused the password. See $es\logs-start.txt" }
    Start-Sleep 1
  }
}
try {
  if ($Compare) { & $dart "$PSScriptRoot\medicine.dart" --compare } else { & $dart "$PSScriptRoot\medicine.dart" }
} finally {
  if ($mine) { taskkill /PID $mine.Id /T /F | Out-Null }
}
