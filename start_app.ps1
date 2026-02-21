Write-Host "Starting Backend..."
Start-Process -FilePath "npm" -ArgumentList "start" -WorkingDirectory "backend"

Write-Host "Starting ML Service..."
# Adjust path if Python needs to run from venv
Start-Process -FilePath "cmd" -ArgumentList "/k c:\Users\ASUS\ML mini project\ml_service\venv\Scripts\activate && python app.py" -WorkingDirectory "ml_service"

Write-Host "Starting Frontend..."
Start-Process -FilePath "npm" -ArgumentList "run dev" -WorkingDirectory "frontend"

Write-Host "All services started!"
