# Regenerate docs/_generated and catalogues after file edits.
# Skips loop-prone paths via sync-docs.py --from-hook.

$ErrorActionPreference = "Stop"
$root = Resolve-Path (Join-Path $PSScriptRoot "..\..")
Set-Location $root

$inputText = [Console]::In.ReadToEnd()

if (Get-Command python -ErrorAction SilentlyContinue) {
    $inputText | & python "scripts\sync-docs.py" --from-hook
    exit $LASTEXITCODE
}
if (Get-Command py -ErrorAction SilentlyContinue) {
    $inputText | & py "scripts\sync-docs.py" --from-hook
    exit $LASTEXITCODE
}

Write-Output "{}"
exit 0