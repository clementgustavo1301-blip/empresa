
/**
 * NEXOS NOTIFICATION ENGINE - v1.1
 * Ponte entre o SaaS e a Central de Notificações do SO/Smartphone.
 */

export const requestNotificationPermission = async (): Promise<NotificationPermission> => {
  if (!('Notification' in window)) {
    console.warn('Este navegador não suporta notificações nativas.');
    return 'denied';
  }

  try {
    const permission = await Notification.requestPermission();
    return permission;
  } catch (error) {
    console.error('Erro ao solicitar permissão de notificação:', error);
    return 'denied';
  }
};

export const sendNativeNotification = (title: string, body: string) => {
  // Verificação de permissão e suporte
  if (!('Notification' in window) || Notification.permission !== 'granted') {
    return;
  }

  // Fixed: Cast to any because 'vibrate' is not present in all TypeScript definitions of NotificationOptions
  // but is supported by Service Workers and many mobile browsers.
  const options: any = {
    body: body,
    icon: 'https://cdn-icons-png.flaticon.com/512/5968/5968292.png', // Ícone representativo da tecnologia Nexos
    badge: 'https://cdn-icons-png.flaticon.com/512/5968/5968292.png',
    vibrate: [200, 100, 200], // Padrão de vibração para feedback tátil em smartphones
    tag: 'nexos-alert',
    renotify: true,
    silent: false,
    requireInteraction: false
  };

  try {
    // Método 1: Notificação de instância direta (Desktop/Android Chrome)
    const n = new Notification(`Nexos: ${title}`, options);
    
    n.onclick = () => {
      window.focus();
      n.close();
    };
  } catch (err) {
    // Método 2: Fallback via Service Worker (Necessário para iOS PWA e background em alguns Androids)
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then((registration) => {
        registration.showNotification(`Nexos: ${title}`, options);
      }).catch(swErr => {
        console.debug('Service Worker não disponível para notificações nativas:', swErr);
      });
    } else {
      console.warn('Fallback de notificação não disponível.');
    }
  }
};
