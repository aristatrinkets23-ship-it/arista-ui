import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoadingService } from '../../../core/services/loading.service';

@Component({
  selector: 'app-luxury-loader',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- 1. TOP SLIM LUXURY GOLD PROGRESS BAR (Non-blocking instant visual feedback) -->
    <div 
      class="luxury-progress-bar-track" 
      *ngIf="loadingService.isLoading$ | async" 
      aria-hidden="true"
    >
      <div class="luxury-progress-bar-indicator"></div>
    </div>

    <!-- 2. FULL ATELIER LUXURY BACKDROP OVERLAY (Shown if operation exceeds 180ms) -->
    <div 
      class="luxury-overlay-backdrop" 
      *ngIf="loadingService.showOverlay$ | async" 
      role="status" 
      aria-live="polite"
      aria-busy="true"
    >
      <div class="luxury-loader-card">
        <!-- Dual Concentric Gold Ring Spinner with Diamond Hallmark -->
        <div class="emblem-wrapper">
          <div class="outer-gold-ring"></div>
          <div class="inner-gold-ring"></div>
          <div class="diamond-hallmark">
            <svg viewBox="0 0 24 24" fill="none" class="diamond-svg">
              <path 
                d="M12 2L3 9L12 22L21 9L12 2Z" 
                stroke="#CFA874" 
                stroke-width="1.6" 
                stroke-linejoin="round"
                fill="rgba(207, 168, 116, 0.12)"
              />
              <path 
                d="M3 9H21M12 2L8.5 9L12 22L15.5 9L12 2Z" 
                stroke="#CFA874" 
                stroke-width="1.2" 
                stroke-linejoin="round"
              />
            </svg>
          </div>
        </div>

        <!-- Luxury Brand Typography -->
        <div class="brand-typography">
          <span class="brand-title">ARISTA TRINKETS</span>
          <span class="brand-subtitle">DEMI-FINE JEWELLERY ATELIER</span>
        </div>

        <!-- Contextual Loading Status Text -->
        <p class="status-caption">
          {{ loadingService.message$ | async }}
        </p>

        <!-- Shimmering Fine Gold Indicator Line -->
        <div class="card-shimmer-track">
          <div class="card-shimmer-indicator"></div>
        </div>

        <!-- Emergency Safety Dismiss Option (Appears if loading exceeds 3.5s to ensure zero lockouts) -->
        <button 
          type="button" 
          class="emergency-dismiss-btn" 
          *ngIf="loadingService.canEmergencyDismiss$ | async"
          (click)="dismiss()"
          title="Click to dismiss loader and continue browsing"
        >
          Taking a moment? Tap to continue &rarr;
        </button>
      </div>
    </div>
  `,
  styles: [`
    /* Top Slim Progress Bar */
    .luxury-progress-bar-track {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: rgba(207, 168, 116, 0.15);
      z-index: 999999;
      overflow: hidden;
      pointer-events: none;
    }

    .luxury-progress-bar-indicator {
      width: 100%;
      height: 100%;
      background: linear-gradient(
        90deg,
        rgba(207, 168, 116, 0) 0%,
        #CFA874 40%,
        #F9EED9 60%,
        #CFA874 80%,
        rgba(207, 168, 116, 0) 100%
      );
      box-shadow: 0 0 10px rgba(207, 168, 116, 0.7);
      animation: progressSweep 1.4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    }

    @keyframes progressSweep {
      0% {
        transform: translateX(-100%);
      }
      100% {
        transform: translateX(100%);
      }
    }

    /* Luxury Backdrop Overlay */
    .luxury-overlay-backdrop {
      position: fixed;
      inset: 0;
      z-index: 999998;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: rgba(253, 251, 247, 0.82);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      animation: overlayFadeIn 0.25s ease-out forwards;
    }

    @keyframes overlayFadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    /* Glassmorphism Luxury Card */
    .luxury-loader-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      max-width: 380px;
      width: 100%;
      padding: 38px 32px 32px;
      background: rgba(255, 255, 255, 0.94);
      border: 1px solid rgba(207, 168, 116, 0.38);
      border-radius: 20px;
      box-shadow: 0 24px 50px rgba(91, 70, 54, 0.12),
                  0 8px 20px rgba(207, 168, 116, 0.08);
      animation: cardPop 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    @keyframes cardPop {
      from {
        transform: scale(0.95);
        opacity: 0;
      }
      to {
        transform: scale(1);
        opacity: 1;
      }
    }

    /* Emblem & Concentric Ring Spinners */
    .emblem-wrapper {
      position: relative;
      width: 82px;
      height: 82px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 22px;
    }

    .outer-gold-ring {
      position: absolute;
      inset: 0;
      border: 2px solid transparent;
      border-top-color: #CFA874;
      border-right-color: rgba(207, 168, 116, 0.4);
      border-radius: 50%;
      animation: rotateRing 1.6s cubic-bezier(0.5, 0, 0.5, 1) infinite;
    }

    .inner-gold-ring {
      position: absolute;
      inset: 8px;
      border: 1.5px solid transparent;
      border-bottom-color: #5B4636;
      border-left-color: rgba(91, 70, 54, 0.35);
      border-radius: 50%;
      animation: rotateRingReverse 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
    }

    .diamond-hallmark {
      position: relative;
      z-index: 2;
      width: 34px;
      height: 34px;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: pulseDiamond 2s ease-in-out infinite;
    }

    .diamond-svg {
      width: 30px;
      height: 30px;
      filter: drop-shadow(0 2px 5px rgba(207, 168, 116, 0.35));
    }

    @keyframes rotateRing {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(360deg);
      }
    }

    @keyframes rotateRingReverse {
      0% {
        transform: rotate(360deg);
      }
      100% {
        transform: rotate(0deg);
      }
    }

    @keyframes pulseDiamond {
      0%, 100% {
        transform: scale(0.96);
        opacity: 0.9;
      }
      50% {
        transform: scale(1.06);
        opacity: 1;
      }
    }

    /* Brand Typography */
    .brand-typography {
      display: flex;
      flex-direction: column;
      gap: 5px;
      margin-bottom: 12px;
    }

    .brand-title {
      font-family: 'Playfair Display', Georgia, serif;
      font-size: 1.15rem;
      font-weight: 700;
      letter-spacing: 0.22em;
      color: #5B4636;
      text-transform: uppercase;
    }

    .brand-subtitle {
      font-family: 'Montserrat', sans-serif;
      font-size: 0.68rem;
      font-weight: 600;
      letter-spacing: 0.2em;
      color: #CFA874;
      text-transform: uppercase;
    }

    /* Status Caption */
    .status-caption {
      font-family: 'Montserrat', sans-serif;
      font-size: 0.84rem;
      font-weight: 400;
      color: #7A6658;
      margin: 0 0 20px;
      line-height: 1.4;
      font-style: italic;
    }

    /* Card Shimmer Track */
    .card-shimmer-track {
      width: 140px;
      height: 2px;
      background: rgba(207, 168, 116, 0.2);
      border-radius: 2px;
      overflow: hidden;
      position: relative;
    }

    .card-shimmer-indicator {
      width: 60px;
      height: 100%;
      background: #CFA874;
      border-radius: 2px;
      animation: shimmerOscillate 1.2s ease-in-out infinite alternate;
    }

    @keyframes shimmerOscillate {
      0% {
        transform: translateX(-30px);
      }
      100% {
        transform: translateX(110px);
      }
    }

    /* Emergency Safety Dismiss Button */
    .emergency-dismiss-btn {
      margin-top: 22px;
      background: none;
      border: none;
      padding: 6px 14px;
      font-family: 'Montserrat', sans-serif;
      font-size: 0.78rem;
      font-weight: 500;
      color: #8C7355;
      text-decoration: underline;
      cursor: pointer;
      transition: color 0.2s ease;
      min-height: auto;
      min-width: auto;
    }

    .emergency-dismiss-btn:hover {
      color: #5B4636;
    }
  `]
})
export class LuxuryLoaderComponent {
  public loadingService = inject(LoadingService);

  dismiss(): void {
    this.loadingService.forceReset();
  }
}
