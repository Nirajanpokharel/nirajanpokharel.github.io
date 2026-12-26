@echo off
python "%~dp0sync-docs.py" %*
if errorlevel 1 py "%~dp0sync-docs.py" %*
