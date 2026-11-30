import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs/operators';
import { LoadingService } from '../services/loading.service';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const loadingService = inject(LoadingService);

  // Skip quiet or background requests (e.g. static assets, health checks, or explicit skip header)
  if (
    req.headers.has('X-Skip-Loading') ||
    req.params.has('skipLoading') ||
    req.url.includes('/assets/') ||
    req.url.endsWith('/health')
  ) {
    const cleanReq = req.clone({
      headers: req.headers.delete('X-Skip-Loading')
    });
    return next(cleanReq);
  }

  // Derive a user-friendly luxury message based on API target
  let message = 'Curating fine jewellery collection...';
  if (req.url.includes('/orders')) {
    message = 'Processing your order...';
  } else if (req.url.includes('/categories')) {
    message = 'Loading atelier collections...';
  } else if (req.url.includes('/products')) {
    message = 'Fetching handcrafted jewellery...';
  } else if (req.url.includes('/cart')) {
    message = 'Updating your selection...';
  } else if (req.url.includes('/auth') || req.url.includes('/login')) {
    message = 'Securing atelier access...';
  }

  loadingService.startRequest(message);

  return next(req).pipe(
    finalize(() => {
      // finalize is 100% guaranteed to execute on success, error, or unsubscription in RxJS
      loadingService.endRequest();
    })
  );
};
