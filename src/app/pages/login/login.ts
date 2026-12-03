import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import {
  LOGIN_BANNER_SLIDES,
  PARTNER_HOSPITAL_LOGO_URL,
} from '../../data/modules.data';
import { PortalState } from '../../core/portal-state';
import { HistreeLogo } from '../../shared/histree-logo';

type RecoveryMode = 'forgot-password' | 'unlock-login' | null;

@Component({
  selector: 'app-login',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, MatIconModule, HistreeLogo],
  templateUrl: './login.html',
})
export class Login {
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly portalState = inject(PortalState);

  protected readonly partnerLogoUrl = PARTNER_HOSPITAL_LOGO_URL;
  protected readonly partnerLogoBroken = signal(false);

  protected readonly slides = LOGIN_BANNER_SLIDES;
  protected readonly activeSlideIndex = signal(0);
  protected readonly carouselPaused = signal(false);
  protected readonly brokenSlideIds = signal<number[]>([]);

  protected readonly activeSlide = computed(
    () => this.slides[this.activeSlideIndex()] ?? this.slides[0],
  );

  protected readonly showPassword = signal(false);
  protected readonly loginError = signal<string | null>(null);
  protected readonly isSubmitting = signal(false);

  protected readonly faceIdModalOpen = signal(false);
  protected readonly faceIdStatus = signal<'scanning' | 'verified'>('scanning');

  protected readonly recoveryMode = signal<RecoveryMode>(null);
  protected readonly recoverySuccess = signal<string | null>(null);

  protected readonly loginForm = new FormGroup({
    username: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  protected readonly recoveryForm = new FormGroup({
    staffIdentifier: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  private autoPlayTimer: ReturnType<typeof setInterval> | null = null;
  private faceIdTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.startAutoScroll();
      this.destroyRef.onDestroy(() => {
        this.stopAutoScroll();
        if (this.faceIdTimer) {
          clearTimeout(this.faceIdTimer);
        }
      });
    }
  }

  protected startAutoScroll(): void {
    this.stopAutoScroll();
    this.carouselPaused.set(false);
    if (!isPlatformBrowser(this.platformId)) return;
    this.autoPlayTimer = setInterval(() => {
      this.activeSlideIndex.update((idx) => (idx + 1) % this.slides.length);
    }, 4500);
  }

  protected pauseAutoScroll(): void {
    this.stopAutoScroll();
    this.carouselPaused.set(true);
  }

  private stopAutoScroll(): void {
    if (this.autoPlayTimer) {
      clearInterval(this.autoPlayTimer);
      this.autoPlayTimer = null;
    }
  }

  protected goToSlide(index: number): void {
    const total = this.slides.length;
    this.activeSlideIndex.set(((index % total) + total) % total);
    if (!this.carouselPaused()) {
      this.startAutoScroll();
    }
  }

  protected nextSlide(): void {
    this.goToSlide(this.activeSlideIndex() + 1);
  }

  protected prevSlide(): void {
    this.goToSlide(this.activeSlideIndex() - 1);
  }

  protected markSlideImageBroken(slideId: number): void {
    this.brokenSlideIds.update((ids) => (ids.includes(slideId) ? ids : [...ids, slideId]));
  }

  protected isSlideBroken(slideId: number): boolean {
    return this.brokenSlideIds().includes(slideId);
  }

  protected togglePasswordVisibility(): void {
    this.showPassword.update((v) => !v);
  }

  protected fillDemoCredentials(): void {
    this.loginForm.setValue({
      username: 'sandeep',
      password: '••••••••••',
    });
    this.loginError.set(null);
  }

  protected submitLogin(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.loginError.set('Please enter both your staff username and password to continue.');
      return;
    }

    this.loginError.set(null);
    this.isSubmitting.set(true);
    const username = this.loginForm.controls.username.value;
    this.portalState.signIn(username);
    this.router.navigate(['/launchpad']);
  }

  protected startFaceIdLogin(): void {
    if (this.faceIdTimer) {
      clearTimeout(this.faceIdTimer);
    }
    this.faceIdStatus.set('scanning');
    this.faceIdModalOpen.set(true);

    if (isPlatformBrowser(this.platformId)) {
      this.faceIdTimer = setTimeout(() => {
        this.faceIdStatus.set('verified');
        this.faceIdTimer = setTimeout(() => {
          this.faceIdModalOpen.set(false);
          this.portalState.signIn('Sandeep');
          this.router.navigate(['/launchpad']);
        }, 550);
      }, 950);
    }
  }

  protected cancelFaceIdLogin(): void {
    if (this.faceIdTimer) {
      clearTimeout(this.faceIdTimer);
      this.faceIdTimer = null;
    }
    this.faceIdModalOpen.set(false);
  }

  protected openRecoveryModal(mode: Exclude<RecoveryMode, null>): void {
    this.recoveryMode.set(mode);
    this.recoverySuccess.set(null);
    this.recoveryForm.reset();
  }

  protected closeRecoveryModal(): void {
    this.recoveryMode.set(null);
    this.recoverySuccess.set(null);
  }

  protected submitRecovery(): void {
    if (this.recoveryForm.invalid) {
      this.recoveryForm.markAllAsTouched();
      return;
    }
    const id = this.recoveryForm.controls.staffIdentifier.value.trim();
    if (this.recoveryMode() === 'forgot-password') {
      this.recoverySuccess.set(
        `A secure password reset link has been dispatched for staff account "${id}".`,
      );
    } else {
      this.recoverySuccess.set(
        `Login lock cleared and MFA verification sent for staff account "${id}".`,
      );
    }
  }
}
