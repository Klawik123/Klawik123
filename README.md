<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>FONIA Telecom</title>
  <style>
    body {
      margin: 0;
      font-family: 'Segoe UI', sans-serif;
      background-color: #fdfdfd;
      color: #222;
    }
    header {
      background-color: #0f4d57;
      color: white;
      padding: 1rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .logo {
      font-size: 1.5rem;
      font-weight: bold;
    }
    nav a {
      color: white;
      margin-left: 1.5rem;
      text-decoration: none;
      font-weight: 500;
    }
    .hero {
      text-align: center;
      padding: 4rem 2rem;
      background-color: #dff3f6;
    }
    .hero h1 {
      font-size: 3rem;
      margin-bottom: 1rem;
    }
    .hero p {
      font-size: 1.2rem;
      margin-bottom: 2rem;
    }
    .btn-primary {
      background-color: #d3122a;
      color: white;
      padding: 1rem 2rem;
      border: none;
      font-size: 1rem;
      border-radius: 8px;
      cursor: pointer;
    }
    .features {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      padding: 4rem 2rem;
      gap: 2rem;
    }
    .feature {
      background: #ffffff;
      border: 1px solid #eee;
      border-radius: 12px;
      padding: 2rem;
      max-width: 300px;
      box-shadow: 0 5px 10px rgba(0,0,0,0.05);
    }
    footer {
      background-color: #0f4d57;
      color: white;
      padding: 2rem;
      text-align: center;
    }
  </style>
</head>
<body>
  <header>
    <div class="logo">FONIA</div>
    <nav>
      <a href="#">Oferta</a>
      <a href="#">Aplikacja</a>
      <a href="#">Kontakt</a>
    </nav>
  </header>

  <section class="hero">
    <h1>31 GB za 7,50 zł</h1>
    <p>Nielimitowane rozmowy, SMS-y i MMS-y. Bez umowy, bez ściemy.</p>
    <button class="btn-primary">Zamów kartę SIM</button>
  </section>

  <section class="features">
    <div class="feature">
      <h2>Cashback</h2>
      <p>Zwrot kasy za niewykorzystany internet – tylko w FONIA.</p>
    </div>
    <div class="feature">
      <h2>Fonia.app</h2>
      <p>Pełna kontrola nad kontem i bonusy w aplikacji mobilnej.</p>
    </div>
    <div class="feature">
      <h2>Zero umów</h2>
      <p>Korzystaj ile chcesz i kiedy chcesz – bez zobowiązań.</p>
    </div>
  </section>

  <footer>
    &copy; 2025 FONIA Telecom – Wszystkie prawa zastrzeżone
  </footer>
</body>
</html>
