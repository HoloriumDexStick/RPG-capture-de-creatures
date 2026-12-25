@echo off
rem Lance NIMBES dans une fenetre dediee (Edge ou Chrome), sinon dans le navigateur par defaut.
chcp 65001 >nul
setlocal
set "JEU=%~dp0dist\index.html"
if not exist "%JEU%" (
  echo Le dossier "dist" est introuvable. Gardez JOUER.bat a cote de lui.
  pause
  exit /b 1
)
set "URL=file:///%JEU:\=/%"
set "URL=%URL: =%%20%"
for %%N in ("%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" "%ProgramFiles%\Google\Chrome\Application\chrome.exe" "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" "%LocalAppData%\Google\Chrome\Application\chrome.exe") do (
  if exist "%%~N" (
    start "" "%%~N" --app="%URL%" --start-maximized
    exit /b 0
  )
)
start "" "%JEU%"
