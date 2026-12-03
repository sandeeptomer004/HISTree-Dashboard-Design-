import { ChangeDetectionStrategy, Component, inject, input, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { HospitalModule } from '../../data/modules.data';
import { PortalState } from '../../core/portal-state';
import { ModuleIcon } from '../../shared/module-icon';

@Component({
  selector: 'app-module-workspace',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, MatIconModule, ModuleIcon],
  template: `
    @let mod = module();
    <div
      role="dialog"
      aria-modal="true"
      tabindex="-1"
      [attr.aria-labelledby]="'workspace-title-' + mod.id"
      class="fixed inset-0 z-50 bg-light-inverse-surface/45 backdrop-blur-sm flex items-center justify-center p-4"
      (click)="onBackdropClick($event)"
      (keydown.escape)="closed.emit()"
    >
      <div
        class="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/70 shadow-2xl flex flex-col"
      >
        <!-- Prism Accent Bar -->
        <div aria-hidden="true" class="grid grid-cols-4 h-1.5 w-full shrink-0">
          <div class="bg-teal-accent"></div>
          <div class="bg-emerald-accent"></div>
          <div class="bg-coral-accent"></div>
          <div class="bg-indigo-accent"></div>
        </div>

        <!-- Workspace Header -->
        <div
          class="px-gutter-lg py-gutter-md border-b border-light-outline-variant/60 flex flex-wrap items-center justify-between gap-gutter-md"
        >
          <div class="flex items-center gap-gutter-md">
            <div
              class="w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center shrink-0 border border-light-outline-variant/40"
              [class]="mod.tileGradient"
            >
              <app-module-icon [moduleId]="mod.id" />
            </div>
            <div class="flex flex-col gap-0.5">
              <div class="flex items-center gap-2 text-body-sm text-light-on-surface-variant">
                <span>{{ mod.department }}</span>
                <span aria-hidden="true">·</span>
                <span>{{ portalState.selectedFacility().shortName }}</span>
              </div>
              <h2
                [id]="'workspace-title-' + mod.id"
                class="font-headline text-headline-md text-light-on-surface"
              >
                {{ mod.name }}
              </h2>
            </div>
          </div>

          <div class="flex items-center gap-2">
            <button
              type="button"
              (click)="togglePin(mod.id)"
              class="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-light-outline-variant text-label-md font-label transition-colors duration-state-change"
              [class]="
                isPinned(mod.id)
                  ? 'bg-teal-tint text-teal-accent border-teal-accent/30'
                  : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container'
              "
            >
              <mat-icon fontSet="material-symbols-outlined" class="text-title-md" aria-hidden="true">
                {{ isPinned(mod.id) ? 'keep_off' : 'keep' }}
              </mat-icon>
              <span>{{ isPinned(mod.id) ? 'Pinned' : 'Pin Module' }}</span>
            </button>

            <button
              type="button"
              (click)="closed.emit()"
              aria-label="Close module workspace"
              class="w-10 h-10 rounded-full inline-flex items-center justify-center bg-light-surface-container-low border border-light-outline-variant/70 text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface"
            >
              <mat-icon fontSet="material-symbols-outlined" class="text-title-md" aria-hidden="true">
                close
              </mat-icon>
            </button>
          </div>
        </div>

        <!-- Module Summary & Metrics -->
        <div class="p-gutter-lg flex flex-col gap-gutter-lg">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
            <p class="font-body text-body-md text-light-on-surface-variant max-w-xl">
              {{ mod.summary }}
            </p>
            <button
              type="button"
              (click)="toggleAddForm()"
              class="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap"
            >
              <mat-icon fontSet="material-symbols-outlined" class="text-title-md" aria-hidden="true">
                {{ showAddForm() ? 'close' : 'add' }}
              </mat-icon>
              <span>{{ showAddForm() ? 'Cancel Entry' : mod.primaryActionLabel }}</span>
            </button>
          </div>

          <!-- 3-Column Metrics Strip -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
            @for (metric of mod.metrics; track metric.label) {
              <div
                class="rounded-xl bg-light-surface-container-low/70 border border-light-outline-variant/50 px-gutter-md py-3 flex items-center justify-between"
              >
                <span class="font-body text-body-sm text-light-on-surface-variant">
                  {{ metric.label }}
                </span>
                <span class="font-headline text-title-lg text-light-on-surface tabular-nums">
                  {{ metric.value }}
                </span>
              </div>
            }
          </div>

          <!-- Quick Entry Form -->
          @if (showAddForm()) {
            <form
              [formGroup]="entryForm"
              (ngSubmit)="submitEntry(mod.id)"
              class="rounded-xl bg-teal-tint/40 border border-teal-accent/25 p-gutter-md flex flex-col gap-gutter-sm"
            >
              <span class="font-label text-label-md text-teal-accent">
                Create {{ mod.primaryActionLabel }} Record
              </span>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <input
                  type="text"
                  formControlName="subject"
                  placeholder="Patient UHID / Reference Name"
                  class="rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none"
                />
                <input
                  type="text"
                  formControlName="detail"
                  placeholder="Ward, Room, or Clinical Remark"
                  class="rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none"
                />
              </div>
              <div class="flex justify-end">
                <button
                  type="submit"
                  class="px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container"
                >
                  Save to Worklist
                </button>
              </div>
            </form>
          }

          <!-- Worklist Table -->
          <div class="rounded-xl border border-light-outline-variant/60 overflow-hidden">
            <div
              class="px-gutter-md py-3 bg-light-surface-container-low border-b border-light-outline-variant/60 flex items-center justify-between"
            >
              <span class="font-label text-label-md text-light-on-surface">
                {{ mod.queueTitle }}
              </span>
              <span class="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                {{ mod.records.length }} entries
              </span>
            </div>

            <div class="divide-y divide-light-outline-variant/40">
              @for (record of mod.records; track record.refId) {
                <div
                  class="px-gutter-md py-3 flex flex-wrap items-center justify-between gap-gutter-sm hover:bg-light-surface-container-low/50 transition-colors"
                >
                  <div class="flex flex-col gap-0.5 min-w-0">
                    <div class="flex items-center gap-2">
                      <span class="font-mono text-mono-sm text-teal-accent tabular-nums">
                        {{ record.refId }}
                      </span>
                      <span class="font-label text-label-md text-light-on-surface truncate">
                        {{ record.subject }}
                      </span>
                    </div>
                    <span class="font-body text-body-sm text-light-on-surface-variant">
                      {{ record.detail }}
                    </span>
                  </div>

                  <div class="flex items-center gap-3 shrink-0">
                    <span class="font-body text-body-sm text-light-outline tabular-nums">
                      {{ record.timestamp }}
                    </span>
                    <span
                      class="font-label text-label-sm px-2.5 py-1 rounded-md border"
                      [class]="statusClasses(record.tone)"
                    >
                      {{ record.status }}
                    </span>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ModuleWorkspace {
  protected readonly portalState = inject(PortalState);

  readonly module = input.required<HospitalModule>();
  readonly closed = output<void>();

  protected readonly showAddForm = signal(false);

  protected readonly entryForm = new FormGroup({
    subject: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    detail: new FormControl('', { nonNullable: true }),
  });

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closed.emit();
    }
  }

  protected isPinned(moduleId: string): boolean {
    return this.portalState.pinnedModuleIds().includes(moduleId);
  }

  protected togglePin(moduleId: string): void {
    this.portalState.togglePinModule(moduleId);
  }

  protected toggleAddForm(): void {
    this.showAddForm.update((v) => !v);
    this.entryForm.reset();
  }

  protected submitEntry(moduleId: string): void {
    if (this.entryForm.invalid) {
      this.entryForm.markAllAsTouched();
      return;
    }
    const { subject, detail } = this.entryForm.getRawValue();
    this.portalState.addModuleRecord(moduleId, subject, detail);
    this.entryForm.reset();
    this.showAddForm.set(false);
  }

  protected statusClasses(tone: 'teal' | 'emerald' | 'coral' | 'indigo'): string {
    switch (tone) {
      case 'emerald':
        return 'bg-emerald-tint text-light-secondary border-emerald-accent/25';
      case 'coral':
        return 'bg-coral-tint text-light-tertiary border-coral-accent/25';
      case 'indigo':
        return 'bg-indigo-tint text-indigo-accent border-indigo-accent/25';
      default:
        return 'bg-teal-tint text-teal-accent border-teal-accent/25';
    }
  }
}
