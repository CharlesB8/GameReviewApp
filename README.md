# Game Review App

## Local backend

Use Java 21, Maven 3.9.6 and PostgreSQL 17. Create a database named
`game_review` owned by a login named `game_review` on `127.0.0.1:5432`.
Set `GAME_REVIEW_DB_PASSWORD` in your environment to the login password.

On Windows, run `.\start-local.ps1` in PowerShell. It starts the PostgreSQL
cluster under `%LOCALAPPDATA%\GameReviewApp\pgdata` if present and stopped.
For a separately managed database, start PostgreSQL yourself and run
`mvn spring-boot:run "-Dspring-boot.run.profiles=local"`.

For databases created with the original 255-character game fields, run
[the widening script](docs/widen-game-fields.sql) once as the database owner.

The local profile updates the schema and inserts sample data only when all
six domain tables are empty. Use a dedicated development database.
Check [health](http://127.0.0.1:8080/actuator/health) and
[games](http://127.0.0.1:8080/api/games). Ctrl+C stops the backend.
The local cluster stays running until shutdown or you run
`pg_ctl stop -D "$env:LOCALAPPDATA\GameReviewApp\pgdata" -m fast`.

# Database scheme:
![UML Diagram](./docs/database.png)
