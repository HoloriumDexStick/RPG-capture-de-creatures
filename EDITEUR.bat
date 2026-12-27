@echo off
rem Lance l'editeur de cartes de NIMBES dans une fenetre dediee (Edge ou Chrome), sinon dans le navigateur par defaut.
chcp 65001 >nul
setlocal DisableDelayedExpansion
set "JEU=%~dp0dist\editeur.html"
if not exist "%JEU%" (
  echo Le dossier "dist" est introuvable. Gardez EDITEUR.bat a cote de lui.
  pause
  exit /b 1
)
rem Adresse du jeu : espaces, dieses et pour cent du chemin doivent etre ecrits autrement.
setlocal EnableDelayedExpansion
set "URL=!JEU:\=/!"
set "URL=!URL:%%=%%25!"
set "URL=!URL: =%%20!"
set "URL=!URL:#=%%23!"
for %%N in ("%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" "%ProgramFiles%\Google\Chrome\Application\chrome.exe" "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" "%LocalAppData%\Google\Chrome\Application\chrome.exe") do (
  if exist "%%~N" (
    start "" "%%~N" --app="file:///!URL!" --start-maximized
    exit /b 0
  )
)
start "" "!JEU!"
