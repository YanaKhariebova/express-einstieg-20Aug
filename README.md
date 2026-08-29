# Express.js Grundlagen – Mini-API

Ein Lernprojekt zu den Grundlagen von Express.js mit Routen, Middleware, JSON-Antworten und Fehlerbehandlung.

## Server starten

```bash
npm start
```

Der Server ist unter `http://localhost:3000` erreichbar.

## Routen

| Methode | Route            | Beschreibung                                      |
| ------- | ---------------- | ------------------------------------------------- |
| GET     | `/`              | Gibt eine kurze Begrüßung zurück.                 |
| GET     | `/about`         | Beschreibt den Zweck des Servers.                 |
| GET     | `/api/status`    | Gibt den aktuellen Serverstatus als JSON zurück.  |
| GET     | `/api/items`     | Gibt alle To-dos als JSON zurück.                 |
| GET     | `/api/items/:id` | Gibt ein einzelnes To-do anhand seiner ID zurück. |

Beispiel: `GET http://localhost:3000/api/items/2`

Wenn eine ID oder Route nicht existiert, antwortet der Server mit dem Statuscode `404`.

## Reflexionsfragen

### Welche Aufgaben übernimmt Express.js in deiner Anwendung?

Express.js erstellt den Webserver, verarbeitet eingehende HTTP-Anfragen und verbindet URLs mit den passenden Routen. Außerdem sendet Express Text, JSON und HTTP-Statuscodes als Antwort zurück.

### Worin besteht die Grundstruktur deiner Express-App?

Die Anwendung besteht aus dem Import von Express, der Erstellung der Express-App, einem definierten Port, Middleware für Logging, verschiedenen Routen, einem Router im Ordner `routes`, einem `404`-Handler und `app.listen()` zum Starten des Servers.

### Welche Route liefert Text, welche JSON, und warum ist das sinnvoll?

Die Routen `/` und `/about` liefern Text. Die Routen `/api/status`, `/api/items` und `/api/items/:id` liefern JSON. Text eignet sich für einfache Informationen. JSON eignet sich für strukturierte Daten, die beispielsweise von einem Frontend verarbeitet werden können.

### Wie unterscheidet sich eine Browser-Antwort von einer API-Antwort?

Eine Browser-Antwort ist häufig für Menschen gedacht und besteht zum Beispiel aus Text oder HTML. Eine API-Antwort enthält meistens strukturierte Daten im JSON-Format, die von anderen Programmen verarbeitet werden können. Ein Browser kann allerdings ebenfalls JSON anzeigen.

### An welcher Stelle würdest du dein Projekt als Nächstes erweitern?

Als Nächstes würde ich die HTTP-Methoden `POST`, `PUT` oder `PATCH` und `DELETE` ergänzen, um To-dos zu erstellen, zu bearbeiten und zu löschen. Danach könnte man die Daten statt in einem Array in einer Datenbank speichern.
