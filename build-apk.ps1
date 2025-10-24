# Build APK Script for PDF Image Converter
# This script sets up the Java environment and builds the APK

Write-Host "🚀 Building PDF Image Converter APK..." -ForegroundColor Cyan
Write-Host ""

# Set JAVA_HOME to Android Studio's bundled JDK
$JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
$env:JAVA_HOME = $JAVA_HOME
$env:PATH = "$JAVA_HOME\bin;$env:PATH"

Write-Host "✅ JAVA_HOME set to: $JAVA_HOME" -ForegroundColor Green
Write-Host ""

# Verify Java is accessible
Write-Host "🔍 Verifying Java installation..." -ForegroundColor Yellow
& "$JAVA_HOME\bin\java.exe" -version
Write-Host ""

# Build the APK
Write-Host "🔨 Building APK (this may take 2-5 minutes on first build)..." -ForegroundColor Yellow
Write-Host ""

npm run cap:sync
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed during sync!" -ForegroundColor Red
    exit 1
}

cd android
.\gradlew assembleDebug

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "🎉 SUCCESS! APK built successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "📦 APK Location:" -ForegroundColor Cyan
    Write-Host "   app\build\outputs\apk\debug\app-debug.apk" -ForegroundColor White
    Write-Host ""
    Write-Host "📱 Install on device:" -ForegroundColor Cyan
    Write-Host "   adb install app\build\outputs\apk\debug\app-debug.apk" -ForegroundColor White
    Write-Host ""
    
    # Check if APK exists and show size
    $apkPath = "app\build\outputs\apk\debug\app-debug.apk"
    if (Test-Path $apkPath) {
        $apkSize = (Get-Item $apkPath).Length / 1MB
        Write-Host "📊 APK Size: $([math]::Round($apkSize, 2)) MB" -ForegroundColor Yellow
    }
} else {
    Write-Host ""
    Write-Host "❌ Build failed! Check the error messages above." -ForegroundColor Red
    Write-Host ""
    Write-Host "💡 Troubleshooting tips:" -ForegroundColor Yellow
    Write-Host "   1. Make sure Android Studio is installed" -ForegroundColor White
    Write-Host "   2. Open Android Studio and let it install SDK components" -ForegroundColor White
    Write-Host "   3. Try: npm run cap:open:android (build from Android Studio)" -ForegroundColor White
    exit 1
}

cd ..
