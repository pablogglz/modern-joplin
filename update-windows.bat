@echo off
rem Modern Joplin - install or update both plugins on Windows.
rem Double-click it. It closes Joplin, downloads the latest release from GitHub,
rem puts both .jpl files in Joplin's plugins folder and opens Joplin again.
setlocal
set "REPO=https://github.com/pablogglz/modern-joplin/releases/latest/download"
set "PROFILE_DIR=%USERPROFILE%\.config\joplin-desktop"
set "PLUGINS=%PROFILE_DIR%\plugins"
set "TMPDIR=%TEMP%\modern-joplin-update"

echo.
echo  Modern Joplin - update
echo  ----------------------
echo  Joplin will be closed. Unsaved changes are saved automatically by Joplin.
echo.
pause

echo  Closing Joplin...
taskkill /IM Joplin.exe >nul 2>&1
timeout /t 4 /nobreak >nul
taskkill /F /IM Joplin.exe >nul 2>&1

if not exist "%PLUGINS%" mkdir "%PLUGINS%"
if not exist "%TMPDIR%" mkdir "%TMPDIR%"

for %%P in (local.modernjoplin.features local.modernnotes.joplin) do (
  echo  Downloading %%P.jpl...
  curl.exe -fsSL -o "%TMPDIR%\%%P.jpl" "%REPO%/%%P.jpl"
  if errorlevel 1 (
    echo.
    echo  Download failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
  copy /Y "%TMPDIR%\%%P.jpl" "%PLUGINS%\%%P.jpl" >nul
)

rem Use the plugin's note list layout (only if Joplin already has a settings file)
if exist "%PROFILE_DIR%\settings.json" (
  powershell -NoProfile -Command "$f='%PROFILE_DIR%\settings.json'; $j=Get-Content -Raw $f | ConvertFrom-Json; $j | Add-Member -Force -NotePropertyName 'notes.listRendererId' -NotePropertyValue 'local.modernjoplin.features:modernList'; [IO.File]::WriteAllText($f, ($j | ConvertTo-Json -Depth 50))"
)

echo  Done. Opening Joplin...
if exist "%LOCALAPPDATA%\Programs\Joplin\Joplin.exe" (
  start "" "%LOCALAPPDATA%\Programs\Joplin\Joplin.exe"
) else if exist "%ProgramFiles%\Joplin\Joplin.exe" (
  start "" "%ProgramFiles%\Joplin\Joplin.exe"
)
echo.
echo  Tip: the theme's colors and fonts apply fully after you restart Joplin once more.
echo.
pause
