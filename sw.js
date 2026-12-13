(async function () {

    // 1. Create PWA Manifest dynamically
    const manifest = {
        name: "My Progressive Web App",
        short_name: "MyPWA",
        start_url: "./",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#2563eb",
        icons: [
            {
                src: "https://via.placeholder.com/192",
                sizes: "192x192",
                type: "image/png"
            },
            {
                src: "https://via.placeholder.com/512",
                sizes: "512x512",
                type: "image/png"
            }
        ]
    };

    const manifestBlob = new Blob(
        [JSON.stringify(manifest)],
        { type: "application/manifest+json" }
    );

    const manifestURL = URL.createObjectURL(manifestBlob);

    const manifestLink = document.createElement("link");
    manifestLink.rel = "manifest";
    manifestLink.href = manifestURL;

    document.head.appendChild(manifestLink);


    // 2. Add PWA Meta Tags
    const theme = document.createElement("meta");
    theme.name = "theme-color";
    theme.content = "#2563eb";

    document.head.appendChild(theme);


    // 3. Register Service Worker dynamically
    if ("serviceWorker" in navigator) {

        const swCode = `
            const CACHE_NAME = "my-pwa-cache-v1";

            self.addEventListener("install", event => {
                self.skipWaiting();
            });

            self.addEventListener("activate", event => {
                event.waitUntil(
                    caches.keys().then(keys =>
                        Promise.all(
                            keys
                                .filter(key => key !== CACHE_NAME)
                                .map(key => caches.delete(key))
                        )
                    )
                );

                self.clients.claim();
            });

            self.addEventListener("fetch", event => {
                if (event.request.method !== "GET") return;

                event.respondWith(
                    caches.match(event.request).then(async cached => {
                        if (cached) return cached;

                        try {
                            const response = await fetch(event.request);

                            if (response.ok &&
                                new URL(event.request.url).origin === location.origin) {
                                const cache = await caches.open(CACHE_NAME);
                                cache.put(event.request, response.clone());
                            }

                            return response;
                        } catch (error) {
                            return new Response("You are offline.", {
                                status: 503
                            });
                        }
                    })
                );
            });
        `;

        const swBlob = new Blob(
            [swCode],
            { type: "application/javascript" }
        );

        const swURL = URL.createObjectURL(swBlob);

        try {
            await navigator.serviceWorker.register(swURL);
            console.log("PWA successfully registered!");
        } catch (error) {
            console.error("PWA registration failed:", error);
        }
    }


    // 4. Create Install Button
    const installBtn = document.createElement("button");

    installBtn.innerText = "Install App";

    installBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 12px 22px;
        background: #2563eb;
        color: white;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        display: none;
        z-index: 99999;
    `;

    document.body.appendChild(installBtn);

    let deferredPrompt;

    window.addEventListener("beforeinstallprompt", event => {
        event.preventDefault();
        deferredPrompt = event;
        installBtn.style.display = "block";
    });

    installBtn.addEventListener("click", async () => {
        if (!deferredPrompt) return;

        deferredPrompt.prompt();

        await deferredPrompt.userChoice;

        deferredPrompt = null;
        installBtn.style.display = "none";
    });

})();
