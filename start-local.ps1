$ErrorActionPreference = 'Stop'
if (!$env:GAME_REVIEW_DB_PASSWORD) {
    throw 'Set GAME_REVIEW_DB_PASSWORD for the local game_review database.'
}

$root = Join-Path $env:LOCALAPPDATA 'GameReviewApp'
$data = Join-Path $root 'pgdata'
if (Test-Path "$data\PG_VERSION") {
    pg_ctl.exe status -D $data
    if ($LASTEXITCODE -eq 3) {
        pg_ctl.exe start -D $data -l "$root\postgres.log" -w
    }
    if ($LASTEXITCODE) { throw 'Check the local PostgreSQL cluster and postgres.log.' }
}

Push-Location $PSScriptRoot
try {
    mvn.cmd spring-boot:run '-Dspring-boot.run.profiles=local'
    if ($LASTEXITCODE) { throw 'Spring Boot failed to start or exited with an error.' }
} finally {
    Pop-Location
}
