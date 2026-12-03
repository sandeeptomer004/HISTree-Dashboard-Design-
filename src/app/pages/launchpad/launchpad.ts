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
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import {
  CATEGORY_FILTERS,
  FACILITIES,
  HospitalModule,
  ModuleCategory,
  PARTNER_HOSPITAL_LOGO_URL,
} from '../../data/modules.data';
import { PortalState } from '../../core/portal-state';
import { HistreeLogo } from '../../shared/histree-logo';
import { ModuleIcon } from '../../shared/module-icon';
import { ModuleWorkspace } from '../../components/module-workspace/module-workspace';
import { AccountSettings } from '../../components/account-settings/account-settings';

@Component({
  selector: 'app-launchpad',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    MatIconModule,
    HistreeLogo,
    ModuleIcon,
    ModuleWorkspace,
    AccountSettings,
  ],
  templateUrl: './launchpad.html',
})
export class Launchpad {
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly portalState = inject(PortalState);

  protected readonly partnerLogoUrl = PARTNER_HOSPITAL_LOGO_URL;
  protected readonly partnerLogoBroken = signal(false);

  protected readonly facilities = FACILITIES;
  protected readonly categories = CATEGORY_FILTERS;

  protected readonly activeSection = signal<'dashboard' | 'settings'>('dashboard');
  protected readonly selectedModuleId = signal<string | null>(null);
  protected readonly isFullscreen = signal(false);
  protected readonly cacheToast = signal<string | null>(null);

  protected readonly searchControl = new FormControl(this.portalState.searchQuery(), {
    nonNullable: true,
  });
  protected readonly facilityControl = new FormControl(this.portalState.selectedFacilityId(), {
    nonNullable: true,
  });

  protected readonly selectedModule = computed<HospitalModule | null>(() => {
    const id = this.selectedModuleId();
    if (!id) return null;
    return this.portalState.modules().find((m) => m.id === id) ?? null;
  });

  protected readonly shiftTimestamp = signal('03/DEC/2026 | 10:36 AM');

  private cacheToastTimer: ReturnType<typeof setTimeout> | null = null;
  private clockTimer: ReturnType<typeof setInterval> | null = null;

  constructor() {
    const searchSub = this.searchControl.valueChanges.subscribe((val) => {
      this.portalState.setSearchQuery(val);
    });

    const facilitySub = this.facilityControl.valueChanges.subscribe((val) => {
      this.portalState.setFacility(val);
    });

    if (isPlatformBrowser(this.platformId)) {
      this.updateLiveClock();
      this.clockTimer = setInterval(() => this.updateLiveClock(), 30000);

      const onFullscreenChange = () => {
        this.isFullscreen.set(Boolean(document.fullscreenElement));
      };
      document.addEventListener('fullscreenchange', onFullscreenChange);

      this.destroyRef.onDestroy(() => {
        searchSub.unsubscribe();
        facilitySub.unsubscribe();
        document.removeEventListener('fullscreenchange', onFullscreenChange);
        if (this.clockTimer) clearInterval(this.clockTimer);
        if (this.cacheToastTimer) clearTimeout(this.cacheToastTimer);
      });
    } else {
      this.destroyRef.onDestroy(() => {
        searchSub.unsubscribe();
        facilitySub.unsubscribe();
      });
    }
  }

  private updateLiveClock(): void {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const months = [
      'JAN',
      'FEB',
      'MAR',
      'APR',
      'MAY',
      'JUN',
      'JUL',
      'AUG',
      'SEP',
      'OCT',
      'NOV',
      'DEC',
    ];
    const month = months[now.getMonth()];
    const year = now.getFullYear();
    const time = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
    this.shiftTimestamp.set(`${day}/${month}/${year} | ${time}`);
  }

  protected selectCategory(category: ModuleCategory): void {
    this.portalState.setCategory(category);
  }

  protected resetFilters(): void {
    this.searchControl.setValue('');
    this.portalState.setSearchQuery('');
    this.portalState.setCategory('all');
  }

  protected openModule(moduleId: string): void {
    this.selectedModuleId.set(moduleId);
  }

  protected closeModule(): void {
    this.selectedModuleId.set(null);
  }

  protected goToSection(section: 'dashboard' | 'settings'): void {
    this.activeSection.set(section);
  }

  protected refreshCache(): void {
    this.portalState.markCacheRefreshed();
    this.cacheToast.set(`Module registry synced at ${this.portalState.lastCacheRefresh()}`);
    if (this.cacheToastTimer) {
      clearTimeout(this.cacheToastTimer);
    }
    if (isPlatformBrowser(this.platformId)) {
      this.cacheToastTimer = setTimeout(() => {
        this.cacheToast.set(null);
      }, 3000);
    }
  }

  protected async toggleFullscreen(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in embedded iframes
    }
  }

  protected signOut(): void {
    this.portalState.signOut();
    this.router.navigate(['/login']);
  }
}
