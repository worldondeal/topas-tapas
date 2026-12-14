# Downloads free-licensed photos from Wikimedia Commons using curl.exe (compliant UA).
param([string]$OutDir = "D:\Worldondeal's Projects\Portfolio-websites\06-topas-tapas\public\photos")

$ErrorActionPreference = "Stop"
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

$UA = "TopasPortfolioDemo/1.0 (contact@portfolio-demo.example)"
$bad = "sign|logo|poster|menu|letreiro|drawing|sketch|map|coat of arms|building|street|station|museum|label|bottle|wine|festival|fair|market stall|supermarket|shop|recipe|book|magazine|advert|duff|simpsons|balloon|costume"

$wanted = [ordered]@{
  "pincho-hero"   = "pintxos tapas"
  "steps-pincho"  = "bruschetta crostini"
  "amigos"        = "people toasting beer glasses"
  "dish-raclette" = "raclette melted cheese"
  "dish-beer"     = "glass of beer"
  "dish-shrimp"  = "gambas prawns cooked"
}

# per-slot: candidate titles MUST match one of these (when provided)
$require = @{
  "pincho-hero"   = "pintxo|pincho|tapa|tapas|canap|montadito|bocadillo"
  "steps-pincho"  = "bruschetta|crostini|canap|tapa|bread"
  "amigos"        = "toast|cheers|clink|friends|people|group|beer|drinks"
  "dish-raclette" = "raclette"
  "dish-beer"     = "beer"
  "dish-shrimp"  = "gambas|prawn|shrimp|langoustine|crevette"
}

$credits = @()
foreach ($name in $wanted.Keys) {
  $dest = Join-Path $OutDir "$name.jpg"
  if (Test-Path $dest) { continue }

  $q = [uri]::EscapeDataString("filetype:bitmap " + $wanted[$name])
  $api = "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=$q&gsrnamespace=6&gsrlimit=12&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1600&format=json"
  $jsonPath = Join-Path $env:TEMP "commons_$name.json"

  & curl.exe -s -A $UA --max-time 40 -o $jsonPath $api
  if (-not (Test-Path $jsonPath)) { $credits += "$name|API-FAIL||"; continue }

  try { $json = Get-Content $jsonPath -Raw | ConvertFrom-Json } catch { $credits += "$name|PARSE-FAIL||"; continue }

  $pages = @()
  if ($json.query.pages) { $pages = @($json.query.pages.PSObject.Properties.Value) }

  $req = $require[$name]
  if ($req) { $pages = @($pages | Where-Object { $_.title -match $req }) }

  $ordered = @($pages | Where-Object { $_.title -notmatch $bad }) + @($pages | Where-Object { $_.title -match $bad })

  $got = $false
  foreach ($p in $ordered) {
    $ii = $p.imageinfo[0]
    if (-not $ii -or -not $ii.thumburl) { continue }
    try {
      & curl.exe -s -A $UA --max-time 60 -o $dest $ii.thumburl
      if ((Test-Path $dest) -and ((Get-Item $dest).Length -gt 45000)) {
        $lic = $ii.extmetadata.LicenseShortName.Value
        $credits += "$name|$($p.title -replace '^File:','')|$lic|$($ii.descriptionurl)"
        $got = $true
        break
      }
    } catch { }
  }
  if (-not $got) { $credits += "$name|FAILED||" }
}

$credits | ForEach-Object { $_ }
$credits | Set-Content -Path (Join-Path $OutDir "credits.txt") -Encoding UTF8


