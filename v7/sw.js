/* Нужен только уведомлениям: страницы и данные не хранит и запросы не перехватывает. */
const open = async (path) => {
  const url = new URL(path, self.location.origin).href;
  const tabs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  const same = tabs.find((x) => x.url === url);
  return same ? same.focus() : self.clients.openWindow(url);
};
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(open(e.notification.data?.url ?? new URL('uvedomleniya', self.registration.scope).href));
});
