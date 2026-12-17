$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem

$projectRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$ipaSource = Join-Path $projectRoot 'artifacts\MyBilly.ipa'
$ipaDestination = Join-Path $projectRoot 'public\downloads\ios\MyBilly.ipa'
$guideSource = Join-Path $projectRoot 'docs\IOS_INSTALL_GUIDE.md'

if (-not (Test-Path -LiteralPath $ipaSource)) {
    throw "IPA mancante: $ipaSource. Esegui prima il workflow Build iOS IPA o copia qui MyBilly.ipa."
}

if ((Get-Item -LiteralPath $ipaSource).Length -lt 1024) {
    throw "IPA troppo piccolo: il file non sembra un'applicazione valida."
}

$resolvedIpa = Resolve-Path -LiteralPath $ipaSource
$temporaryZip = Join-Path $projectRoot ("ipa-validation-" + [Guid]::NewGuid().ToString() + '.zip')
Copy-Item -LiteralPath $resolvedIpa -Destination $temporaryZip

try {
    $archiveEntries = [System.IO.Compression.ZipFile]::OpenRead($temporaryZip)
    try {
        $appInfoEntries = @(
            $archiveEntries.Entries | Where-Object {
                ($_.FullName -replace '\\', '/') -match '^Payload/[^/]+\.app/Info\.plist$'
            }
        )
        if ($appInfoEntries.Count -eq 0) {
            throw "IPA non valido: manca Payload/*.app/Info.plist."
        }
    }
    finally {
        $archiveEntries.Dispose()
    }
}
finally {
    Remove-Item -LiteralPath $temporaryZip -Force -ErrorAction SilentlyContinue
}

New-Item -ItemType Directory -Path (Split-Path $ipaDestination) -Force | Out-Null
Copy-Item -LiteralPath $ipaSource -Destination $ipaDestination -Force

if (-not (Test-Path -LiteralPath $guideSource)) {
    throw "Guida iOS mancante: $guideSource."
}

Write-Host "IPA validato e copiato in $ipaDestination"
