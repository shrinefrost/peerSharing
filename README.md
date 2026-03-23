# 📁 Express File Server with IP Blocking

A simple client-server file sharing application built with **Node.js + Express** as a university networking assignment. One computer acts as the server and others connect as clients over a local network (LAN/WiFi).

---

## 📌 Features

- 📂 Serve files from a shared `public/` folder
- 🌐 Clients can browse and download files via a web browser (no install needed)
- 🚫 Server admin can **block/unblock** any client by IP address in real time
- 👥 Live client list showing all connected IPs
- 🛡️ Admin panel to manage clients

---

## 🗂️ Project Structure

```
file-server/
├── server.js        ← Express server (runs on server PC)
├── client.html      ← Client UI (opened in browser by clients)
├── admin.html       ← Admin panel (to block/unblock clients)
├── package.json
├── node_modules/
└── public/          ← Put files to share here
    ├── sample.pdf
    └── notes.txt
```

---

## 🛠️ Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org) (LTS version recommended)

### Steps

```bash
# 1. Clone this repository
git clone https://github.com/your-username/file-server.git
cd file-server

# 2. Install dependencies
npm install

# 3. Add files you want to share into the public/ folder
mkdir public
# Copy your PDFs, images, text files, etc. into ./public/

# 4. Start the server
node server.js
```

You should see:
```
✅  Server running on http://0.0.0.0:3000
   Client UI  → http://<YOUR_IP>:3000/
   Admin UI   → http://<YOUR_IP>:3000/admin
```

---

## 🖥️ Full Procedure — Using on Different Computers (LAN Setup)

This section covers the complete step-by-step procedure for running the project across multiple real computers — 1 server PC and 3 client PCs — all connected to the same WiFi or LAN network.

---

### 📋 Requirements Before Starting

- All computers must be connected to the **same WiFi router or LAN switch**
- Server PC must have **Node.js installed**
- Client PCs need **only a web browser** (Chrome, Firefox, Edge — anything works)
- **Windows Firewall** on the server PC must allow Node.js (explained below)

---

### 🖥️ STEP 1 — Setup the Server PC

#### 1.1 Install Node.js (only on server PC)
1. Go to [https://nodejs.org](https://nodejs.org)
2. Download the **LTS version**
3. Run the installer and keep clicking **Next** (default settings are fine)
4. After install, open **Command Prompt** and verify:
   ```bash
   node -v
   npm -v
   ```
   Both should print a version number like `v20.x.x`

#### 1.2 Download / Clone the Project (only on server PC)
```bash
git clone https://github.com/your-username/file-server.git
cd file-server
```
Or manually copy the project folder to the server PC via USB/Google Drive.

#### 1.3 Install Dependencies (only on server PC)
```bash
npm install
```
This installs Express. You'll see a `node_modules/` folder appear.

#### 1.4 Add Files to Share
Put any files you want clients to download inside the `public/` folder:
```
file-server/
└── public/
    ├── notes.pdf
    ├── assignment.docx
    └── image.png
```

#### 1.5 Start the Server
```bash
node server.js
```

You should see this output:
```
✅  Server running on http://0.0.0.0:3000
   Client UI  → http://<YOUR_IP>:3000/
   Admin UI   → http://<YOUR_IP>:3000/admin
```

#### 1.6 Find the Server PC's IP Address
Open a **new Command Prompt window** (keep the server running) and run:
```bash
ipconfig
```
Look for **IPv4 Address** under your active WiFi or Ethernet adapter:
```
Wireless LAN adapter Wi-Fi:
   IPv4 Address. . . . . . . . . . . : 192.168.1.10   ← this is your server IP
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
```

> 📝 **Note down this IP** — you'll share it with all client PCs.  
> In this example, the server IP is `192.168.1.10`. Replace it with your actual IP throughout.

#### 1.7 Allow Node.js Through Windows Firewall
When Node.js first runs, Windows may show a firewall popup — click **Allow Access**.

If you missed the popup or clients can't connect:
1. Open **Windows Defender Firewall**
2. Click **Allow an app or feature through Windows Defender Firewall**
3. Click **Change Settings** → **Allow another app**
4. Browse to `C:\Program Files\nodejs\node.exe`
5. Check both **Private** and **Public** → Click **OK**

---

### 💻 STEP 2 — Connect Client PCs

No installation is needed on client computers. Just follow these steps:

#### 2.1 Make Sure All PCs Are on the Same Network
- Connect all client PCs to the **same WiFi network** as the server PC
- To verify, open Command Prompt on a client PC and ping the server:
  ```bash
  ping 192.168.1.10
  ```
  If you see replies like `Reply from 192.168.1.10` → ✅ Connection is working  
  If you see `Request timed out` → ❌ Check firewall or WiFi connection

#### 2.2 Open the Client UI in Browser
On each client PC, open any browser and go to:
```
http://192.168.1.10:3000
```
*(Replace `192.168.1.10` with the actual server IP from Step 1.6)*

The client will see:
- A list of all files available in the server's `public/` folder
- Download buttons for each file
- A message if their IP has been blocked

#### 2.3 Download a File
Click any file name or download button in the browser — the file will download directly.

---

### 🛡️ STEP 3 — Use the Admin Panel (Block/Unblock Clients)

The admin panel is for the **server operator** to manage client access.

#### 3.1 Open the Admin Panel
On the server PC (or any PC on the network), open:
```
http://192.168.1.10:3000/admin
```

#### 3.2 View Connected Clients
The admin panel shows a table of all IPs that have connected, for example:

| IP Address    | Status    | Action          |
|---------------|-----------|-----------------|
| 192.168.1.11  | ✅ Allowed | [Block]         |
| 192.168.1.12  | ✅ Allowed | [Block]         |
| 192.168.1.13  | 🚫 Blocked | [Unblock]       |

#### 3.3 Block a Client
1. Find the client's IP in the table
2. Click the **Block** button next to it
3. That client will immediately get a **403 Forbidden** error when they try to access any file

#### 3.4 Unblock a Client
1. Find the blocked IP in the table (shown in red or marked Blocked)
2. Click the **Unblock** button
3. The client can now access files again immediately

#### 3.5 Pre-emptively Block an IP
You can block an IP even before they connect:
1. In the admin panel, find the manual input field
2. Type the IP address (e.g., `192.168.1.15`)
3. Click **Block**

---

### 🗺️ Full Network Diagram

```
                         [ WiFi Router / Switch ]
                                   |
              ┌────────────────────┼────────────────────┐
              |                    |                     |
      [Server PC]           [Client PC 1]         [Client PC 2]
      192.168.1.10          192.168.1.11          192.168.1.12
      node server.js        Opens browser         Opens browser
      Hosts files           → :3000               → :3000
      Admin: /admin
              |
       [Client PC 3]
       192.168.1.13
       Opens browser
       → :3000
```

---

### ✅ Quick Reference — Who Does What

| Computer | Task | Command / URL |
|----------|------|---------------|
| **Server PC** | Install Node.js & Express | `npm install` |
| **Server PC** | Start the server | `node server.js` |
| **Server PC** | Find its IP | `ipconfig` |
| **Server PC** | Open admin panel | `http://192.168.1.10:3000/admin` |
| **Client PC 1** | Access files | `http://192.168.1.10:3000` |
| **Client PC 2** | Access files | `http://192.168.1.10:3000` |
| **Client PC 3** | Access files | `http://192.168.1.10:3000` |

---

## 🔒 How IP Blocking Works

Every incoming request passes through a middleware that checks the client's IP against a blocked list:

```js
const blockedIPs = new Set();

app.use((req, res, next) => {
    const ip = req.socket.remoteAddress;

    if (blockedIPs.has(ip)) {
        return res.status(403).json({ error: "Blocked" });
    }

    next();
});
```

- When you click **Block** in the admin panel → `blockedIPs.add(ip)`
- When you click **Unblock** → `blockedIPs.delete(ip)`
- Blocked clients instantly receive a **403 Forbidden** response

---

## 🧪 Testing on a Single Computer

You can simulate multiple clients on one PC using different browser tabs:

| Who | URL |
|-----|-----|
| Client 1 | `http://localhost:3000` |
| Client 2 | `http://localhost:3000` (new tab) |
| Client 3 | `http://localhost:3000` (new tab) |
| Admin | `http://localhost:3000/admin` |

> ⚠️ All tabs will share the same IP (`127.0.0.1`) on a single machine. Blocking one will block all. Use multiple PCs for real per-client blocking.

---

## 🔧 Troubleshooting

| Problem | Fix |
|--------|-----|
| Clients can't connect | Make sure all PCs are on the same WiFi network |
| Connection times out | Allow Node.js through Windows Firewall |
| Port already in use | Change `PORT` in `server.js` to another number like `4000` |
| `node` not recognized | Reinstall Node.js from [nodejs.org](https://nodejs.org) |

---

## 🧰 Tech Stack

- [Node.js](https://nodejs.org)
- [Express.js](https://expressjs.com)
- Vanilla HTML/CSS/JavaScript (no frontend framework)

---

## 📄 License

This project was made for educational purposes as part of a university networking assignment.
