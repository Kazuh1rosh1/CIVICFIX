# Contributing to CivicFix

Thank you for your interest in contributing to **CivicFix** ([`Kazuh1rosh1/CIVICFIX`](https://github.com/Kazuh1rosh1/CIVICFIX))!

---

## 🛠️ Development Workflow

1. **Fork & Clone the Repository**
   ```bash
   git clone https://github.com/Kazuh1rosh1/CIVICFIX.git
   cd CIVICFIX
   npm install
   ```

2. **Environment Configuration**
   Copy `.env.example` to `.env` and configure `VITE_GOOGLE_MAPS_API_KEY`:
   ```bash
   cp .env.example .env
   ```

3. **Create a Feature Branch**
   ```bash
   git checkout -b feat/your-feature-name
   ```

4. **Verify Design & TypeScript Standards**
   - Ensure all color tokens follow the CivicFix palette (`#FAFAFA` canvas, `#A51C30` emergency crimson, `#F4BB44` warning amber, `#1B1212` ink).
   - Run the TypeScript compiler and production build before opening a pull request:
     ```bash
     npm run lint
     npm run build
     ```

5. **Open a Pull Request**
   Push your branch and open a Pull Request against `main` on [`https://github.com/Kazuh1rosh1/CIVICFIX`](https://github.com/Kazuh1rosh1/CIVICFIX).
