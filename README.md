# 🌤️ Meteo App | ITS Full Stack Project

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Status](https://img.shields.io/badge/status-stable-success.svg)

> Un'applicazione web moderna progettata per fornire previsioni meteo precise e in tempo reale. Il progetto è stato sviluppato con un focus sull'efficienza del codice, utilizzando JavaScript puro (Vanilla) per gestire l'interazione con API RESTful esterne, il Geocoding e l'aggiornamento asincrono dell'interfaccia utente, senza dipendere da librerie o framework di terze parti

---

## 📑 Table of Contents
* [Anteprima](#-anteprima)
* [Tecnologie](#-tecnologie-tech-stack)
* [Funzionalità](#-funzionalità)
* [Installazione](#-installazione)
* [Struttura del Codice](#-struttura-del-codice)
* [Licenza](#-licenza)

---

## 📸 Anteprima
Ecco come appare l'applicazione su Desktop:

![App Screenshot](assets/app-preview.png)

---

## 🛠 Tecnologie (Tech Stack)
Il progetto è stato realizzato seguendo la filosofia **"Vanilla First"**, senza framework esterni.

| Tecnologia | Utilizzo |
|Data | Descrizione |
|--- |--- |
| **HTML5** | Struttura semantica della pagina |
| **CSS3** | Flexbox, Responsive Design, CSS Variables |
| **JavaScript (ES6)** | Logica asincrona (Async/Await), Fetch API, DOM Manipulation |
| **Open-Meteo API** | Dati meteorologici e Geocoding (Lat/Lon) |
| **JSON** | Web App Manifest per configurazione PWA |

---

## ✨ Funzionalità

- **🔎 Geocoding Intelligente:** L'utente inserisce il nome della città (es. "Milano") e l'app converte automaticamente in coordinate geografiche.
- **⚡ Chiamate Asincrone:** Utilizzo di `async/await` per gestire le richieste API in sequenza senza bloccare l'interfaccia.
- **🎨 UI Dinamica:** Il DOM viene aggiornato in tempo reale con i dati ricevuti (Temperatura, Descrizione Meteo).
- **🛡️ Error Handling:** Gestione degli errori (es. città non trovata o problemi di rete) con feedback visivo.

---

## 📂 Struttura del Codice
L'architettura del file system segue le best practices di separazione delle responsabilità:

```text
meteo-app/
├── assets/
│   └── app-preview.png    # Screenshot per la documentazione
├── css/
│   └── style.css          # Foglio di stile
├── js/
│   └── script.js          # Logica applicativa
├── index.html             # Entry point
├── manifest.json          # Configurazione App
└── README.md              # Documentazione tecnica