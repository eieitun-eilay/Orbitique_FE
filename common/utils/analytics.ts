export function trackEvent(
  eventName: string,
  properties?: Record<string, any>
): void {
  if (typeof window !== 'undefined') {
    const w = window as unknown as Window & { gtag?: Function };
    if (w.gtag) {
      w.gtag('event', eventName, properties);
    }
  }
}

export function trackPageView(url: string): void {
  if (typeof window !== 'undefined') {
    const w = window as unknown as Window & { gtag?: Function };
    if (w.gtag) {
      w.gtag('config', process.env.NEXT_PUBLIC_GA_ID || '', {
        page_path: url
      });
    }
  }
}

export function trackException(error: Error, fatal: boolean = false): void {
  if (typeof window !== 'undefined') {
    const w = window as unknown as Window & { gtag?: Function };
    if (w.gtag) {
      w.gtag('event', 'exception', {
        description: error.message,
        fatal
      });
    }
  }
}

export function identifyUser(userId: string, traits?: Record<string, any>): void {
  if (typeof window !== 'undefined') {
    const w = window as unknown as Window & { analytics?: { identify: Function } };
    if (w.analytics && w.analytics.identify) {
      w.analytics.identify(userId, traits);
    }
  }
}

export function trackScreenView(screenName: string): void {
  if (typeof window !== 'undefined') {
    const w = window as unknown as Window & { gtag?: Function };
    if (w.gtag) {
      w.gtag('event', 'screen_view', {
        screen_name: screenName
      });
    }
  }
}

export function trackTiming(
  category: string,
  variable: string,
  value: number,
  label?: string
): void {
  if (typeof window !== 'undefined') {
    const w = window as unknown as Window & { gtag?: Function };
    if (w.gtag) {
      w.gtag('event', 'timing_complete', {
        name: variable,
        value,
        event_category: category,
        event_label: label
      });
    }
  }
}