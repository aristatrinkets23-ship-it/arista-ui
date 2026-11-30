import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private inFlightRequests = 0;
  private readonly MAX_SAFE_DURATION_MS = 7000; // 7 seconds hard safety limit
  private readonly OVERLAY_DELAY_MS = 180;      // 180ms debounce to avoid flicker on instant requests
  private readonly EMERGENCY_DISMISS_MS = 3500;  // 3.5s to show gentle dismiss button

  private safetyTimeoutId: any = null;
  private overlayDelayTimeoutId: any = null;
  private emergencyDismissTimeoutId: any = null;

  // Emits whether any network request or route is currently in flight
  private loadingSubject = new BehaviorSubject<boolean>(false);
  public isLoading$ = this.loadingSubject.asObservable();

  // Emits whether the full screen luxury center overlay should be visible
  private showOverlaySubject = new BehaviorSubject<boolean>(false);
  public showOverlay$ = this.showOverlaySubject.asObservable();

  // Contextual loading message
  private messageSubject = new BehaviorSubject<string>('Curating fine jewellery collection...');
  public message$ = this.messageSubject.asObservable();

  // Emergency dismiss trigger if loading takes unusually long
  private canDismissSubject = new BehaviorSubject<boolean>(false);
  public canEmergencyDismiss$ = this.canDismissSubject.asObservable();

  /**
   * Increments active request counter and starts protective safety timers.
   */
  startRequest(message?: string): void {
    this.inFlightRequests++;
    if (message) {
      this.messageSubject.next(message);
    }

    if (this.inFlightRequests === 1) {
      this.clearAllTimers();
      this.loadingSubject.next(true);

      // Show center overlay only if operation takes longer than OVERLAY_DELAY_MS
      this.overlayDelayTimeoutId = setTimeout(() => {
        if (this.inFlightRequests > 0) {
          this.showOverlaySubject.next(true);
        }
      }, this.OVERLAY_DELAY_MS);

      // Offer gentle dismiss option if operation exceeds 3.5 seconds
      this.emergencyDismissTimeoutId = setTimeout(() => {
        if (this.inFlightRequests > 0) {
          this.canDismissSubject.next(true);
        }
      }, this.EMERGENCY_DISMISS_MS);

      // CRITICAL FAIL-SAFE CIRCUIT BREAKER:
      // Absolutely guarantees loader can NEVER remain stuck in an infinite loop
      this.safetyTimeoutId = setTimeout(() => {
        if (this.inFlightRequests > 0 || this.loadingSubject.value) {
          console.warn('[LoadingService] Safety circuit breaker triggered: auto-dismissing loader after 7s timeout.');
          this.forceReset();
        }
      }, this.MAX_SAFE_DURATION_MS);
    }
  }

  /**
   * Decrements active request counter and closes loader when all requests complete.
   */
  endRequest(): void {
    this.inFlightRequests = Math.max(0, this.inFlightRequests - 1);
    if (this.inFlightRequests === 0) {
      this.clearAllTimers();
      this.loadingSubject.next(false);
      this.showOverlaySubject.next(false);
      this.canDismissSubject.next(false);
      this.messageSubject.next('Curating fine jewellery collection...');
    }
  }

  /**
   * Forcibly clears all loading states and resets counter to zero.
   * Can be invoked manually by the user or by safety circuit breakers.
   */
  forceReset(): void {
    this.inFlightRequests = 0;
    this.clearAllTimers();
    this.loadingSubject.next(false);
    this.showOverlaySubject.next(false);
    this.canDismissSubject.next(false);
    this.messageSubject.next('Curating fine jewellery collection...');
  }

  private clearAllTimers(): void {
    if (this.overlayDelayTimeoutId) {
      clearTimeout(this.overlayDelayTimeoutId);
      this.overlayDelayTimeoutId = null;
    }
    if (this.emergencyDismissTimeoutId) {
      clearTimeout(this.emergencyDismissTimeoutId);
      this.emergencyDismissTimeoutId = null;
    }
    if (this.safetyTimeoutId) {
      clearTimeout(this.safetyTimeoutId);
      this.safetyTimeoutId = null;
    }
  }
}
