
<!DOCTYPE html>
<html lang="sw">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#008000">
  <meta name="description" content="CHI-SHOPPING ONLINE - Duka la mtandaoni Tanzania.">

  <title>CHI-SHOPPING ONLINE</title>

  <link rel="manifest" href="/manifest.json">

  <style>
    * {
      box-sizing: border-box;
    }

    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      background: #ffffff;
    }

    .loading {
      position: fixed;
      inset: 0;
      display: grid;
      place-items: center;
      font-family: Arial, sans-serif;
      font-size: 16px;
      color: #155724;
      background: white;
      z-index: 0;
    }

    iframe {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      border: none;
      background: white;
      z-index: 1;
    }
  </style>
</head>

<body>

  <div class="loading">
    Inafungua CHI-SHOPPING ONLINE...
  </div>

  <iframe
    title="CHI-SHOPPING ONLINE"
    src="https://script.google.com/macros/s/AKfycbyImg99NhEraBSPNV9BkUrhSE6oceSOk5tBxvgcQwTjjWKzhrroZErOI1qLdccO_1l40g/exec"
    allow="payment *; clipboard-read; clipboard-write">
  </iframe>

  <script>
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", function() {
        navigator.serviceWorker.register("/service-worker.js")
          .catch(function(error) {
            console.error("Service Worker:", error);
          });
      });
    }
  </script>

</body>
</html>
