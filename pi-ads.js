(function () {
  var script = document.createElement("script");
  script.src = "https://sdk.minepi.com/pi-sdk.js";
  script.onload = function () {
    if (!window.Pi) return;
    Pi.init({ version: "2.0" });
    Pi.authenticate(["username"], function () {})
      .then(function () {
        var btn = document.createElement("button");
        btn.textContent = "Support us with a Pi Ad";
        btn.style.cssText = "position:fixed;bottom:16px;right:16px;z-index:9999;padding:12px 16px;border:0;border-radius:999px;background:#6f2dbd;color:#fff;font-weight:700;box-shadow:0 4px 16px rgba(0,0,0,.25)";
        btn.onclick = async function () {
          btn.disabled = true;
          try {
            var ready = await Pi.Ads.isAdReady("interstitial");
            if (!ready.ready) {
              await Pi.Ads.requestAd("interstitial");
            }
            await Pi.Ads.showAd("interstitial");
          } catch (e) {}
          btn.disabled = false;
        };
        document.body.appendChild(btn);
      })
      .catch(function () {});
  };
  document.head.appendChild(script);
})();