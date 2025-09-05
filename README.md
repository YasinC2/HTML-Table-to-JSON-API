# HTML Table to JSON API

This project is a simple **Cloudflare Worker** that takes a target URL, extracts all HTML tables from it, and returns the data as JSON.  
It uses the [`tabletojson`](https://www.npmjs.com/package/tabletojson) library and Cloudflare’s **Node.js compatibility** support.


## 🚀 Features
- Deployable to **Cloudflare Workers**
- Extracts **HTML tables** from any public URL
- Returns the result as a clean **JSON API**


## 📦 Requirements
- [Cloudflare account](https://dash.cloudflare.com/)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/)
- Node.js (for local development)


## 🛠️ Installation & Setup

### 1. Clone this repo
```bash
git clone https://github.com/YasinC2/HTML-Table-to-JSON-API.git
cd HTML-Table-to-JSON-API
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run locally

```bash
npx wrangler dev
```

### 4. Deploy to Cloudflare

```bash
npx wrangler deploy
```


## 📖 Usage

Once deployed, you can call your Worker like this:

```bash
curl "https://YOUR_WORKER_SUBDOMAIN.workers.dev/api?target_url=https://example.com/page-with-tables"
```

Response example:

```json
[
  [
    { "Column 1": "Value A1", "Column 2": "Value A2" },
    { "Column 1": "Value B1", "Column 2": "Value B2" }
  ]
]
```


## 🙏 Credits

* [tabletojson](https://www.npmjs.com/package/tabletojson) – Converts HTML tables into JSON
* [Cloudflare Workers](https://developers.cloudflare.com/workers/) – Serverless platform with Node.js compatibility


## 📄 License

This project is licensed under the MIT License.