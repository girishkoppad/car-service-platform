@echo off
echo Resetting AutoAid Database...
cd server
del autoaid.db
echo Database deleted. Restart server to create fresh database with admin user.
echo.
echo Default Login:
echo Email: admin@autoaid.com
echo Password: admin123
echo.
pause
