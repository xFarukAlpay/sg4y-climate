@echo off
set "NODE_DIR=%~dp0.tools\node-v24.15.0-win-x64"
set "PATH=%NODE_DIR%;%PATH%"
"%NODE_DIR%\npm.cmd" %*
