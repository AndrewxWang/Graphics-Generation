@echo off
rem Installs the MapleClips Lower Thirds panel for Premiere Pro (Windows).
rem Lets Premiere load unsigned panels (PlayerDebugMode), then copies this folder into the CEP extensions folder.
set "DEST=%APPDATA%\Adobe\CEP\extensions\MapleClips"
for %%v in (10 11 12 13) do reg add "HKCU\Software\Adobe\CSXS.%%v" /v PlayerDebugMode /t REG_SZ /d 1 /f >nul
if exist "%DEST%" rmdir /s /q "%DEST%"
xcopy "%~dp0*" "%DEST%\" /e /i /y /q >nul
echo.
echo Installed to %DEST%
echo Restart Premiere Pro, then open Window ^> Extensions ^> MapleClips Lower Thirds.
pause
