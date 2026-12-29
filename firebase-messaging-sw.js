importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDqOT7hgI_Eap0SXzdno4Mzzh-x8kvysCQ",
  authDomain: "my-telegram-clone-d0ffb.firebaseapp.com",
  projectId: "my-telegram-clone-d0ffb",
  storageBucket: "my-telegram-clone-d0ffb.firebasestorage.app",
  messagingSenderId: "151621397174",
  appId: "1:151621397174:web:08a414ba242f7da452d417"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "NEXORA";
  const options = {
    body: payload.notification?.body || "Новое сообщение",
    icon: "/icon-192.png", // замените на путь к вашей иконке
    data: { chatId: payload.data?.chatId || "" },
    tag: payload.data?.chatId || "nexora-msg",
    renotify: true
  };
  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const chatId = event.notification.data?.chatId || "";
  const url = chatId ? `/?chat=${encodeURIComponent(chatId)}` : "/";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if ("focus" in client) {
          client.navigate(url);
          return client.focus();
        }
      }
      return clients.openWindow(url);
    })
  );
});