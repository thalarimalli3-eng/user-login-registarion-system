# 🔐 Flask Auth App

A full-stack **User Login & Registration System** built with:
- **Flask** – Python web framework
- **SQLite** – Lightweight database
- **Bootstrap 5** – Responsive UI
- **Werkzeug** – Password hashing

---

## 🚀 Features

- ✅ User Registration with validation
- ✅ Secure Login with password hashing (bcrypt via Werkzeug)
- ✅ Session management (cookies)
- ✅ Protected dashboard (login required)
- ✅ Profile page
- ✅ Flash messages
- ✅ Password strength meter
- ✅ Show/hide password toggle
- ✅ Responsive Bootstrap 5 UI

---

## 📁 Project Structure

```
flask-auth-app/
├── app.py                  # Main Flask application
├── requirements.txt        # Python dependencies
├── Procfile                # For Render/Railway deployment
├── render.yaml             # Render deployment config
├── .gitignore
├── README.md
├── static/
│   ├── css/
│   │   └── style.css       # Custom styles
│   └── js/
│       └── main.js         # Password strength, toggle
└── templates/
    ├── base.html           # Base layout with navbar
    ├── login.html          # Login page
    ├── register.html       # Registration page
    ├── dashboard.html      # Protected dashboard
    └── profile.html        # User profile page
```

---

## ⚙️ Local Setup

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/flask-auth-app.git
cd flask-auth-app
```

### 2. Create a virtual environment
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Mac / Linux
python3 -m venv venv
source venv/bin/activate
```

### 3. Install dependencies
```bash
pip install -r requirements.txt
```

### 4. Run the app
```bash
python app.py
```

### 5. Open in browser
```
http://127.0.0.1:5000
```

---

## 🐙 Push to GitHub

```bash
# Initialize git (only first time)
git init
git add .
git commit -m "Initial commit: Flask auth app"

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/flask-auth-app.git
git branch -M main
git push -u origin main
```

---

## ☁️ Deploy to Render (Free)

1. Go to [https://render.com](https://render.com) and sign up
2. Click **New → Web Service**
3. Connect your GitHub repo
4. Set these values:
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn app:app`
   - **Environment Variable:** `SECRET_KEY` = (any random string)
5. Click **Deploy** 🎉

---

## 🧠 Concepts Learned

| Concept | Where Used |
|---------|-----------|
| Password Hashing | `generate_password_hash()` in register |
| Session Cookies | `session['user_id']` after login |
| Auth Decorator | `@login_required` on protected routes |
| CRUD with SQLite | User creation and lookup |
| Flash Messages | Feedback after actions |
| Jinja2 Templates | Dynamic HTML rendering |

---

## 📸 Screenshots

| Page | Description |
|------|-------------|
| `/login` | Email + password login form |
| `/register` | Sign up with validation |
| `/dashboard` | Protected user dashboard |
| `/profile` | User profile details |

---

## 📄 License

MIT – Free to use and modify.
