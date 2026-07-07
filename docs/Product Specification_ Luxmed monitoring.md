![][image1]

# Product Specification: Luxmed monitoring

# **PROBLEM**

Users often need to book appointments in Luxmed but desirable time slots become available unpredictably. They have to manually refresh the website/application multiple times a day.

The goal of this project is to automatically monitor appointment availability and notify users when matching appointments appear.

# **VISION**

A lightweight Telegram interface to bot that continuously monitors appointment availability in Luxmed and sends notifications when matching appointments become available.

The project is intentionally built in small iterations, validating real user demand before investing significant development effort.

# **SUCCESS CRITERIA**

Iteration 1 will be considered successful if:

* The bot successfully detects at least 3 useful appointments.  
* I had zero-to-small effort in maintaining bot while looking for first 3 appointments

# **TECH STACK**

* Node.js  
* TypeScript (strict: false)  
* Puppeteer  
* grammY  
* SQLite  
* node-cron

# **SCOPE \- Iteration 1 (PoC)**

## **Goal**

Validate the technical feasibility and usefulness of automated Luxmed appointment monitoring.

Estimated effort: **10–20 hours**

## **Users**

Initially:

* myself  
* family

No public release.

## **Platform**

Telegram only. No web interface.

## **User Flows**

| Start /start Shows short introduction.??? Create monitor /new 1\) Select a city: Warszawa Wroclaw Krakow 2\) Select specialist: Dermatologist Orthopedist Etc 3\) Start date Date Picker 4\) End date Date Picker Bot responds Monitoring created ✅ List monitors /list Displays: Warsaw \- Dermatologist \- 01.08–20.08 \- Status: Active (Delete button)  Delete monitor /delete Delete from /list command Update monitor No update monitor option for now. Just delete and create a new one |
| :---- |

## **Background Worker**

Every 15–30 minutes:

* loads all active monitors  
* checks Luxmed  
* compares results  
* sends notification  
  * With number and details of existed appointments  
  * No appointments message (in silent mode or not to send in general)

## 

## **Notification**

Example when there is an appointment:

| 🎉 54 Appointment found TBD  |
| :---- |

Example when there is no appointments:

| — |
| :---- |

## **Definition of Done**

The iteration is complete when:

* Bot is deployed.  
* Monitoring can be created.  
* Monitoring persists.  
* Worker checks periodically.  
* Notification is delivered.  
* Monitoring can be removed.

## **Out of Scope**

* No web UI  
* No payments  
* No authentication  
* No admin panel  
* No analytics  
* No auto-booking  
* No multiple providers  
* No multilingual support  
* No beautiful onboarding

# **OPEN QUESTION**

* How often should monitoring run?  
* How many monitors per user should be allowed? 1 monitor for iteration 1

# **USEFUL FEATURES**

* Mute/pause monitor button in “Appointment found” message  
* Deeplink or weblink to Patient portal in mobile/desktop device  
* Analytics

# **EDGE CASES**

* Когда у мониторинга есть start и end date и что делать когда **Current date \>= end date**

---

# **Iteration 2 (Closed Alpha)**

* **Multiple monitors per user**  
* **Better specialty selection**  
* **Clinic filtering**  
* **Doctor filtering**  
* **Edit monitor**  
* **Pause/resume monitor**  
* **Better logging**  
* **Better deployment**

**Target audience:**

**Family \+ trusted friends.**

---

# **Iteration 3 (Internal Beta)**

**Target audience:**

**\~300 colleagues with Luxmed.**

**Features:**

* **onboarding**  
* **usage limits**  
* **feedback collection**  
* **Buy Me a Coffee**  
* **monitoring statistics**  
* **simple landing page**

---

# **Iteration 4 (Public Product)**

**Only if previous iterations validate demand.**

**Possible features:**

* **Web dashboard**  
* **Secure authentication**  
* **Subscription plans**  
* **Stripe payments**  
* **Multiple healthcare providers**  
* **Family accounts**  
* **Better infrastructure**  
* **Auto-booking (if feasible)**  
* **Queue processing**  
* **Monitoring at scale**

# 

# **Work Log**

03.07.2026 \- 0.5h \- Ресерч, создание этого документа, скоуп 1-й итерации

06.07.2026 \- 1h \- Еще ресерч и определение скоупа 1 итерации

[image1]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnAAAAAHCAYAAACIq3DzAAAAQUlEQVR4Xu3WMQ0AIADAMFziCFGYgx8FLOnRZwo25l4HAICO8QYAAP5m4AAAYgwcAECMgQMAiDFwAAAxBg4AIOYClIUh9UOLBN8AAAAASUVORK5CYII=>