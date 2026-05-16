# 🛡️ ThreatBlock — Decentralized Threat Intelligence Registry

ThreatBlock is a security-first Web3 decentralized application (dApp) designed to automate event triage, extract indicators of compromise (IoCs), and immutably record malicious threat vectors directly onto the Ethereum blockchain. 

By combining an AI-powered pipeline with smart contract ledgers, ThreatBlock acts as an unalterable Global Registry Feed to prevent threat actors from retroactively modifying log evidence or incident history during active network breaches.

---

## 🚀 Core Features

* **AI-Driven Vector Triage:** Leverages serverless neural pipelines to dynamically parse raw, unstructured SOC alerts, firewall records, and Zeek/Suricata network sensor data.
* **Automated Threat Categorization:** Automatically extracts critical data parameters—including malicious wallet addresses, threat actors, and attack classifications (Phishing, Malware, Smart Contract Exploits)—assigning real-time confidence scores.
* **Immutable Blockchain Logging:** Utilizes `ethers.js` to securely hand off validated threat intelligence payloads to a custom Solidity smart contract running on the Ethereum public network.
* **Cryptographic Identity Verification:** Requires Web3 wallet signatures via MetaMask, ensuring all threat telemetry submitted to the decentralized ledger maps back to an authenticated and verified security analyst's address.
* **Futuristic HUD Dashboard:** Designed with a tailored dark-mode, high-fidelity security operations user interface optimized for instant visibility.

---

## 🏗️ Technical Architecture & Stack

The application employs a highly distributed, decoupled architecture spanning frontend interfaces, serverless AI orchestration, and blockchain execution environments:

* **Frontend:** Semantic HTML5, Tailwind CSS (Custom Dark HUD layout), Vanilla JavaScript ES6
* **Web3 Integration:** Ethers.js (v5), MetaMask Browser Extension
* **Backend Pipeline:** Netlify Serverless Functions, Node.js
* **AI Core:** Gemini Pro API (Advanced Natural Language Processing & Parameter Extraction)
* **Blockchain Layer:** Solidity Smart Contracts, Remix IDE, Ethereum Sepolia Test Network

---

## 🛠️ Installation & Local Development

### Prerequisites
* [Node.js](https://nodejs.org/) (v16.x or higher)
* [Netlify CLI](https://docs.netlify.com/cli/get-started/) (`npm install netlify-cli -g`)
* [MetaMask](https://metamask.io/) browser extension configured for the Sepolia Test Network

### 1. Clone & Install Dependencies
```bash
git clone [https://github.com/mudassar28/threatblock-dapp.git](https://github.com/mudassar28/threatblock-dapp.git)
cd threatblock-dapp
npm install
