@echo off
setlocal EnableExtensions

set "ROOT=%~dp0"
set "GEN=%ROOT%pdf-generator"
set "OUT=%ROOT%output\pdf"
set "STAGE=%ROOT%output\pdf-build-stage"
set "NODE_EXE="

where node >nul 2>&1 && set "NODE_EXE=node"
if not defined NODE_EXE (
  for /d %%D in ("%ProgramFiles%\WindowsApps\OpenAI.CodexPrimaryRuntime.*") do (
    if exist "%%~D\dependencies\node\bin\node.exe" set "NODE_EXE=%%~D\dependencies\node\bin\node.exe"
  )
)
if not defined NODE_EXE goto no_node
if not exist "%GEN%\node_modules\marked\package.json" goto no_dependencies

if not exist "%ROOT%output" mkdir "%ROOT%output"
if not exist "%OUT%" mkdir "%OUT%"
if not exist "%STAGE%" mkdir "%STAGE%"

rem Clear only stale PDFs in the fixed staging folder.
for %%N in (Organic Inorganic Physical BEd GK) do if exist "%STAGE%\%%N.pdf" del /q "%STAGE%\%%N.pdf"

pushd "%GEN%" || goto build_failed
"%NODE_EXE%" generate.js "%STAGE%"
set "BUILD_RESULT=%ERRORLEVEL%"
popd
if not "%BUILD_RESULT%"=="0" goto build_failed

for %%N in (Organic Inorganic Physical BEd GK) do if not exist "%STAGE%\%%N.pdf" goto incomplete_build

rem Replace only the five generated study PDFs; leave any other output files alone.
for %%N in (Organic Inorganic Physical BEd GK) do if exist "%OUT%\%%N.pdf" del /f /q "%OUT%\%%N.pdf"
for %%N in (Organic Inorganic Physical BEd GK) do (
  move /y "%STAGE%\%%N.pdf" "%OUT%\%%N.pdf" >nul
  if errorlevel 1 goto replace_failed
)

rmdir "%STAGE%" 2>nul
echo Successfully rebuilt Organic, Inorganic, Physical, BEd and GK PDFs.
echo Saved to: "%OUT%"
if not "%~1"=="--no-pause" pause
exit /b 0

:no_node
echo Node.js was not found. Install Node.js 18 or newer, or run this from the Codex desktop environment.
if not "%~1"=="--no-pause" pause
exit /b 1

:no_dependencies
echo PDF packages are missing. Open a terminal in "%GEN%" and run: pnpm install --store-dir .pnpm-store --node-linker=hoisted
if not "%~1"=="--no-pause" pause
exit /b 1

:incomplete_build
echo The build did not create all five PDFs. Existing final PDFs were kept.
if not "%~1"=="--no-pause" pause
exit /b 1

:build_failed
echo PDF generation failed. Existing final PDFs were kept.
if not "%~1"=="--no-pause" pause
exit /b 1

:replace_failed
echo Could not replace all PDFs. Check that the PDF files are not open in another app.
if not "%~1"=="--no-pause" pause
exit /b 1
