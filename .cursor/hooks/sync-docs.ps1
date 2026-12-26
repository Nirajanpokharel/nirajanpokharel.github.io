# Regenerate docs/_generated and catalogues after file edits.
# Skips loop-prone paths via sync-docs.py --from-hook.

$ErrorActionPreference = "Stop"
$root = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
if (-not (Test-Path (Join-Path $root "scripts\sync-docs.py"))) {
    $root = Split-Path $PSScriptRoot -Parent | Split-Path -Parent
}
Set-Location $root

$inputText = [Console]::In.ReadToEnd()
$py = Get-Command python -ErrorAction SilentlyContinue
if (-not $py) {
    $py = Get-Command py -ErrorAction SilentlyContinue
    if ($py) {
        $inputText | & py "scripts\sync-docs.py" --from-hook
        exit $LASTEXITCODE
    }
    Write-Output "{}"
    exit 0
}

$inputText | & python "scripts\sync-docs.py" --from-hook
exit $LASTEXITCODE