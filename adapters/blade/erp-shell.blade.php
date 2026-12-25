{{-- Drop-in Laravel Blade Master Shell for Unified Utilitarian ERP UI --}}
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>@yield('title', config('app.name', 'Operations ERP'))</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="{{ asset('css/erp-utilitarian.css') }}">
  <script src="{{ asset('js/erp-theme-umd.js') }}"></script>
  <script>window.DelanErpTheme.init('cerulean');</script>
  @stack('styles')
</head>
<body>
  <div class="erp-app">
    <aside class="erp-sidebar" id="erpSidebar">
      <div class="erp-brand">
        <div class="erp-brand-name">{{ config('app.name', 'OPERATIONS ERP') }}</div>
        <div class="erp-brand-sub">@yield('brand_sub', 'Unified Console')</div>
      </div>
      <nav>
        @yield('sidebar')
      </nav>
    </aside>

    <div class="erp-main">
      <header class="erp-topbar">
        <div style="display:flex;align-items:center;gap:10px;">
          <button type="button" class="erp-btn erp-btn-xs" onclick="document.getElementById('erpSidebar').classList.toggle('is-open')">☰</button>
          @yield('topbar_left')
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <select id="erpThemeSelect" class="erp-search" style="min-width:155px;height:30px;font-size:12px;" onchange="window.DelanErpTheme.apply(this.value, true)">
          </select>
          @yield('topbar_right')
        </div>
      </header>

      <main class="erp-shell">
        @yield('content')
      </main>
    </div>
  </div>

  <script>
    (function () {
      var sel = document.getElementById('erpThemeSelect');
      if (!sel || !window.DelanErpTheme) return;
      var saved = window.DelanErpTheme.getSaved('cerulean');
      Object.keys(window.DelanErpTheme.themes).forEach(function (k) {
        var opt = document.createElement('option');
        opt.value = k;
        opt.textContent = window.DelanErpTheme.themes[k].label;
        if (k === saved) opt.selected = true;
        sel.appendChild(opt);
      });
    })();
  </script>
  @stack('scripts')
</body>
</html>
