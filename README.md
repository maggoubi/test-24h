# 24h Technical Test – LMS (Formly)

Reproduction de l’écran Figma **“Gestion des identifiants — Formateurs / Admins”** avec :
- **Frontend** : React + TypeScript + Vite + TailwindCSS + composants type shadcn/ui
- **Backend** : Laravel (API JSON) + seed
- **Data fetching** : TanStack React Query

Figma (référence) : https://www.figma.com/design/k5LzM8HBal97zIHPUwy1e5/24h-Technical-Test?node-id=0-1

---

## ⚙️ Démarrage rapide (local)

### 1) Backend Laravel (MySQL ou SQLite)

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Modifiez `.env` comme suit :
```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=formly_db
DB_USERNAME=formly_user
DB_PASSWORD=formly_pass_123
```

Ensuite :
```bash
php artisan migrate --seed
php artisan serve
```
API disponible sur `http://127.0.0.1:8000/api`.

**Endpoints exposés**
- `GET /api/stats` → compteurs formateurs/admins
- `GET /api/trainers` → liste des formateurs
- `GET /api/admins` → liste des admins

---

### 2) Frontend React

```bash
cd frontend
npm install
cp .env.example .env   # VITE_API_URL par défaut : http://127.0.0.1:8000/api
npm run dev
```
UI sur `http://127.0.0.1:5173`.

> Si l’API n’est pas à cette URL, modifiez `VITE_API_URL` dans `frontend/.env`.

---

## 🧪 Contrat API (extrait)

```ts
type Role = 'trainer' | 'admin'

type User = {
  id: number
  role: Role
  first_name: string
  last_name: string
  email: string
  phone: string
  assigned_trainings?: number   // pour les formateurs
  role_label?: string | null    // pour les admins
  joined_at: string             // yyyy-mm-dd
}

type Stats = { trainer: number; admin: number }
```

---

## 🚀 Déploiement AWS (résumé)

- **Backend (Laravel)** : Elastic Beanstalk (PHP) ou ECS/Fargate. DB **RDS (MySQL)**. S3 pour stockage. Logs/metrics **CloudWatch**.
- **Frontend (Vite)** : `npm run build`, upload du dossier `dist/` sur **S3** + **CloudFront** (invalidation).
- **CI/CD (GitHub Actions)** : 
  - Front : build + upload S3 + invalidation CloudFront.
  - Back : `composer install --no-dev`, `php artisan migrate --force` pendant une fenêtre de maintenance, variables d’env. via EB/SSM.
- **Sécurité** : CORS limité au domaine front, HTTPS partout, WAF sur CloudFront/ALB.

---

## ❗️Dépannage

- **Alias `@` (frontend)** : configuré dans `vite.config.ts` (`alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) }`). Redémarrez Vite après modif.
- **CORS (backend)** : ajoutez l’URL du front dans `config/cors.php` (`allowed_origins`).
- **Ports** : front 5173, back 8000 (par défaut). Modifiez `VITE_API_URL` si besoin.