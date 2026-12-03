import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {
  FACILITIES,
  FacilityOption,
  HOSPITAL_MODULES,
  HospitalModule,
  ModuleCategory,
} from '../data/modules.data';

export interface StaffProfile {
  username: string;
  displayName: string;
  role: string;
  department: string;
  employeeCode: string;
  faceIdEnabled: boolean;
  shiftAlertsEnabled: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class PortalState {
  private readonly platformId = inject(PLATFORM_ID);

  readonly staffProfile = signal<StaffProfile>({
    username: 'sandeep',
    displayName: 'Sandeep',
    role: 'Senior Clinical Operations Lead',
    department: 'Enterprise Care Operations',
    employeeCode: 'HT-4028',
    faceIdEnabled: true,
    shiftAlertsEnabled: true,
  });

  readonly isAuthenticated = signal<boolean>(false);
  readonly selectedFacilityId = signal<string>(FACILITIES[0].id);
  readonly activeCategory = signal<ModuleCategory>('all');
  readonly searchQuery = signal<string>('');
  readonly sidebarOpen = signal<boolean>(true);
  readonly pinnedModuleIds = signal<string[]>(['adt', 'emergency', 'billing', 'pharmacy']);
  readonly lastCacheRefresh = signal<string>('10:36 AM');

  readonly modules = signal<HospitalModule[]>(HOSPITAL_MODULES);

  readonly selectedFacility = computed<FacilityOption>(() => {
    const id = this.selectedFacilityId();
    return FACILITIES.find((f) => f.id === id) ?? FACILITIES[0];
  });

  readonly filteredModules = computed<HospitalModule[]>(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const category = this.activeCategory();

    return this.modules().filter((mod) => {
      const matchesCategory = category === 'all' || mod.category === category;
      const matchesSearch =
        !query ||
        mod.name.toLowerCase().includes(query) ||
        mod.department.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  });

  readonly userInitial = computed<string>(() => {
    const name = this.staffProfile().displayName.trim();
    return name ? name.charAt(0).toUpperCase() : 'S';
  });

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      try {
        const storedUser = window.sessionStorage.getItem('histree_staff_name');
        const storedFacility = window.sessionStorage.getItem('histree_facility_id');
        if (storedUser) {
          this.staffProfile.update((p) => ({
            ...p,
            displayName: storedUser,
            username: storedUser.toLowerCase().replace(/\s+/g, '.'),
          }));
          this.isAuthenticated.set(true);
        }
        if (storedFacility && FACILITIES.some((f) => f.id === storedFacility)) {
          this.selectedFacilityId.set(storedFacility);
        }
      } catch {
        // Ignore storage access errors in restricted contexts
      }
    }
  }

  signIn(rawUsername: string): void {
    const trimmed = rawUsername.trim();
    const cleanName = trimmed
      ? trimmed
          .split(/[.\s_-]+/)
          .filter(Boolean)
          .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
          .join(' ')
      : 'Sandeep';

    this.staffProfile.update((p) => ({
      ...p,
      username: trimmed || 'sandeep',
      displayName: cleanName || 'Sandeep',
    }));
    this.isAuthenticated.set(true);

    if (isPlatformBrowser(this.platformId)) {
      try {
        window.sessionStorage.setItem('histree_staff_name', cleanName || 'Sandeep');
      } catch {
        // Ignore storage errors
      }
    }
  }

  signOut(): void {
    this.isAuthenticated.set(false);
    if (isPlatformBrowser(this.platformId)) {
      try {
        window.sessionStorage.removeItem('histree_staff_name');
      } catch {
        // Ignore storage errors
      }
    }
  }

  setFacility(facilityId: string): void {
    this.selectedFacilityId.set(facilityId);
    if (isPlatformBrowser(this.platformId)) {
      try {
        window.sessionStorage.setItem('histree_facility_id', facilityId);
      } catch {
        // Ignore storage errors
      }
    }
  }

  setCategory(category: ModuleCategory): void {
    this.activeCategory.set(category);
  }

  setSearchQuery(query: string): void {
    this.searchQuery.set(query);
  }

  toggleSidebar(): void {
    this.sidebarOpen.update((v) => !v);
  }

  togglePinModule(moduleId: string): void {
    this.pinnedModuleIds.update((pins) =>
      pins.includes(moduleId) ? pins.filter((id) => id !== moduleId) : [...pins, moduleId],
    );
  }

  addModuleRecord(moduleId: string, subject: string, detail: string): void {
    const trimmedSubject = subject.trim();
    const trimmedDetail = detail.trim();
    if (!trimmedSubject) return;

    this.modules.update((list) =>
      list.map((mod) => {
        if (mod.id !== moduleId) return mod;
        const nextNum = 4100 + mod.records.length + 1;
        const prefix = mod.name.slice(0, 3).toUpperCase().replace(/[^A-Z]/g, 'H');
        const now = new Date();
        const timeStr = now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        });
        const newRecord = {
          refId: `${prefix}-${nextNum}`,
          subject: trimmedSubject,
          detail: trimmedDetail || `${mod.department} — Staff Entry`,
          timestamp: timeStr,
          status: 'Active',
          tone: 'teal' as const,
        };
        const currentQueue = Number.parseInt(mod.metrics[0]?.value ?? '10', 10) || 10;
        return {
          ...mod,
          metrics: [
            { label: 'Active Queue', value: `${currentQueue + 1}` },
            ...mod.metrics.slice(1),
          ],
          records: [newRecord, ...mod.records],
        };
      }),
    );
  }

  updateProfile(patch: Partial<StaffProfile>): void {
    this.staffProfile.update((prev) => ({ ...prev, ...patch }));
    if (patch.displayName && isPlatformBrowser(this.platformId)) {
      try {
        window.sessionStorage.setItem('histree_staff_name', patch.displayName);
      } catch {
        // Ignore storage errors
      }
    }
  }

  markCacheRefreshed(): void {
    const now = new Date();
    this.lastCacheRefresh.set(
      now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }),
    );
  }
}
