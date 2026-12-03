import { ChangeDetectionStrategy, Component, inject, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { FACILITIES } from '../../data/modules.data';
import { PortalState } from '../../core/portal-state';

@Component({
  selector: 'app-account-settings',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, MatIconModule],
  template: `
    <section
      aria-label="Account Settings"
      class="flex-1 flex flex-col gap-gutter-md rounded-xl bg-light-surface-container border border-light-outline-variant/60 p-gutter-md lg:p-gutter-lg shadow-xl shadow-light-primary/5"
    >
      <div
        class="flex flex-wrap items-center justify-between gap-gutter-sm pb-3 border-b border-light-outline-variant/50"
      >
        <div class="flex flex-col gap-0.5">
          <h2 class="font-headline text-headline-md text-light-on-surface">
            Account &amp; Workstation Settings
          </h2>
          <p class="font-body text-body-sm text-light-on-surface-variant">
            Manage your staff profile, default hospital campus, and biometric sign-in preferences.
          </p>
        </div>

        <button
          type="button"
          (click)="backToDashboard.emit()"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-teal-tint hover:text-teal-accent transition-colors duration-state-change"
        >
          <mat-icon fontSet="material-symbols-outlined" class="text-title-md" aria-hidden="true">
            arrow_back
          </mat-icon>
          <span>Back to Dashboard</span>
        </button>
      </div>

      <form
        [formGroup]="settingsForm"
        (ngSubmit)="saveSettings()"
        class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg"
      >
        <div
          class="lg:col-span-7 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-md"
        >
          <h3 class="font-title text-title-md text-light-on-surface">Staff Credentials</h3>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label class="flex flex-col gap-gutter-xs">
              <span class="font-label text-label-md text-light-on-surface">Display Name</span>
              <input
                type="text"
                formControlName="displayName"
                class="rounded-md border border-light-outline-variant bg-light-surface-container-low/50 px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none"
              />
            </label>

            <label class="flex flex-col gap-gutter-xs">
              <span class="font-label text-label-md text-light-on-surface">Employee Code</span>
              <input
                type="text"
                formControlName="employeeCode"
                class="rounded-md border border-light-outline-variant bg-light-surface-container-low/50 px-3.5 py-2.5 font-mono text-mono-sm text-light-on-surface focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none"
              />
            </label>

            <label class="flex flex-col gap-gutter-xs">
              <span class="font-label text-label-md text-light-on-surface">Clinical Role</span>
              <input
                type="text"
                formControlName="role"
                class="rounded-md border border-light-outline-variant bg-light-surface-container-low/50 px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none"
              />
            </label>

            <label class="flex flex-col gap-gutter-xs">
              <span class="font-label text-label-md text-light-on-surface">Department</span>
              <input
                type="text"
                formControlName="department"
                class="rounded-md border border-light-outline-variant bg-light-surface-container-low/50 px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none"
              />
            </label>
          </div>

          <label class="flex flex-col gap-gutter-xs">
            <span class="font-label text-label-md text-light-on-surface">
              Default Hospital Facility
            </span>
            <select
              formControlName="facilityId"
              class="rounded-md border border-light-outline-variant bg-light-surface-container-low/50 px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none"
            >
              @for (facility of facilities; track facility.id) {
                <option [value]="facility.id">{{ facility.name }}</option>
              }
            </select>
          </label>
        </div>

        <div
          class="lg:col-span-5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/60 p-gutter-lg flex flex-col justify-between gap-gutter-md"
        >
          <div class="flex flex-col gap-gutter-md">
            <h3 class="font-title text-title-md text-light-on-surface">Security &amp; Alerts</h3>

            <label
              class="flex items-start justify-between gap-gutter-md p-3 rounded-lg bg-light-surface-container-low/60 border border-light-outline-variant/50 cursor-pointer"
            >
              <div class="flex flex-col gap-0.5">
                <span class="font-label text-label-md text-light-on-surface">
                  Face ID Biometric Login
                </span>
                <span class="font-body text-body-sm text-light-on-surface-variant">
                  Allow workstation camera authentication on the login screen.
                </span>
              </div>
              <input
                type="checkbox"
                formControlName="faceIdEnabled"
                class="mt-1 h-4 w-4 rounded border-light-outline-variant text-light-primary focus:ring-light-primary"
              />
            </label>

            <label
              class="flex items-start justify-between gap-gutter-md p-3 rounded-lg bg-light-surface-container-low/60 border border-light-outline-variant/50 cursor-pointer"
            >
              <div class="flex flex-col gap-0.5">
                <span class="font-label text-label-md text-light-on-surface">
                  Critical Shift Notifications
                </span>
                <span class="font-body text-body-sm text-light-on-surface-variant">
                  Display handover alerts and emergency stat notices during active shift.
                </span>
              </div>
              <input
                type="checkbox"
                formControlName="shiftAlertsEnabled"
                class="mt-1 h-4 w-4 rounded border-light-outline-variant text-light-primary focus:ring-light-primary"
              />
            </label>
          </div>

          <div class="flex flex-col gap-2">
            @if (savedNotice()) {
              <div
                class="rounded-md bg-emerald-tint border border-emerald-accent/30 px-3 py-2 text-light-secondary font-body text-body-sm"
              >
                {{ savedNotice() }}
              </div>
            }

            <button
              type="submit"
              class="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change"
            >
              <mat-icon fontSet="material-symbols-outlined" class="text-title-md" aria-hidden="true">
                save
              </mat-icon>
              <span>Save Preferences</span>
            </button>
          </div>
        </div>
      </form>
    </section>
  `,
})
export class AccountSettings {
  private readonly portalState = inject(PortalState);
  readonly backToDashboard = output<void>();

  protected readonly facilities = FACILITIES;
  protected readonly savedNotice = signal<string | null>(null);

  protected readonly settingsForm = new FormGroup({
    displayName: new FormControl(this.portalState.staffProfile().displayName, {
      nonNullable: true,
      validators: [Validators.required],
    }),
    employeeCode: new FormControl(this.portalState.staffProfile().employeeCode, {
      nonNullable: true,
      validators: [Validators.required],
    }),
    role: new FormControl(this.portalState.staffProfile().role, {
      nonNullable: true,
      validators: [Validators.required],
    }),
    department: new FormControl(this.portalState.staffProfile().department, {
      nonNullable: true,
      validators: [Validators.required],
    }),
    facilityId: new FormControl(this.portalState.selectedFacilityId(), {
      nonNullable: true,
    }),
    faceIdEnabled: new FormControl(this.portalState.staffProfile().faceIdEnabled, {
      nonNullable: true,
    }),
    shiftAlertsEnabled: new FormControl(this.portalState.staffProfile().shiftAlertsEnabled, {
      nonNullable: true,
    }),
  });

  protected saveSettings(): void {
    if (this.settingsForm.invalid) {
      this.settingsForm.markAllAsTouched();
      return;
    }
    const v = this.settingsForm.getRawValue();
    this.portalState.updateProfile({
      displayName: v.displayName.trim() || 'Sandeep',
      employeeCode: v.employeeCode.trim(),
      role: v.role.trim(),
      department: v.department.trim(),
      faceIdEnabled: v.faceIdEnabled,
      shiftAlertsEnabled: v.shiftAlertsEnabled,
    });
    this.portalState.setFacility(v.facilityId);
    this.savedNotice.set('Staff profile and workstation preferences updated.');
  }
}
