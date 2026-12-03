import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-module-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @switch (moduleId()) {
      @case ('adt') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="6" y="18" width="10" height="22" rx="2" fill="#90D0E5" stroke="#191C1D" stroke-width="1.5" />
          <rect x="32" y="18" width="10" height="22" rx="2" fill="#99F5CA" stroke="#191C1D" stroke-width="1.5" />
          <rect x="14" y="9" width="20" height="31" rx="2.5" fill="#FFFFFF" stroke="#191C1D" stroke-width="1.5" />
          <circle cx="24" cy="17.5" r="5.5" fill="#FFEDE6" />
          <path d="M24 14.5v6M21 17.5h6" stroke="#D96B27" stroke-width="2.4" stroke-linecap="round" />
          <rect x="19" y="29" width="10" height="11" rx="1.5" fill="#0F5C6E" stroke="#191C1D" stroke-width="1.4" />
          <rect x="9" y="23" width="3" height="3" rx="0.5" fill="#4353B3" />
          <rect x="36" y="23" width="3" height="3" rx="0.5" fill="#0F5C6E" />
        </svg>
      }
      @case ('ar') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M12 8h18l8 8v24a2.5 2.5 0 0 1-2.5 2.5h-23A2.5 2.5 0 0 1 10 40V10.5A2.5 2.5 0 0 1 12.5 8z" fill="#EEF0FF" stroke="#191C1D" stroke-width="1.5" />
          <path d="M30 8v8h8" fill="#4353B3" stroke="#191C1D" stroke-width="1.5" stroke-linejoin="round" />
          <rect x="15" y="14" width="10" height="5" rx="1" fill="#1B7F5C" />
          <rect x="25" y="22" width="9" height="11" rx="2" fill="#FFFFFF" stroke="#0F5C6E" stroke-width="1.5" />
          <path d="M27.5 25.5h4M27.5 29h4" stroke="#0F5C6E" stroke-width="1.5" stroke-linecap="round" />
          <circle cx="16.5" cy="33.5" r="5.5" fill="#D96B27" stroke="#191C1D" stroke-width="1.4" />
          <path d="M16.5 30.8v5.4M14.8 32.3h3.4M14.8 34.7h3.4" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" />
        </svg>
      }
      @case ('asset-management') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <circle cx="24" cy="21" r="14" fill="#90D0E5" stroke="#191C1D" stroke-width="1.5" />
          <circle cx="24" cy="21" r="7" fill="#FFFFFF" stroke="#0F5C6E" stroke-width="2" />
          <path d="M10 36h28v4.5H10z" fill="#4353B3" stroke="#191C1D" stroke-width="1.5" stroke-linejoin="round" />
          <rect x="18" y="24" width="12" height="12" rx="2" fill="#99F5CA" stroke="#191C1D" stroke-width="1.5" />
          <path d="M21 29h6" stroke="#D96B27" stroke-width="2.2" stroke-linecap="round" />
        </svg>
      }
      @case ('billing') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M12 8h20v32l-4-2.5L24 40l-4-2.5L16 40l-4-2.5V8z" fill="#FFFFFF" stroke="#191C1D" stroke-width="1.5" stroke-linejoin="round" />
          <rect x="16" y="13" width="12" height="4.5" rx="1" fill="#D96B27" />
          <path d="M16 22h12M16 27h8" stroke="#4353B3" stroke-width="2" stroke-linecap="round" />
          <circle cx="33" cy="33" r="6.5" fill="#1B7F5C" stroke="#191C1D" stroke-width="1.5" />
          <path d="M30.2 33l2 2 3.8-3.8" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      }
      @case ('bio-bank') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M24 6C24 6 11 20 11 28.5a13 13 0 0 0 26 0C37 20 24 6 24 6z" fill="#FFDBCB" stroke="#191C1D" stroke-width="1.5" stroke-linejoin="round" />
          <circle cx="24" cy="28.5" r="6.5" fill="#D96B27" />
          <path d="M24 25v7M20.5 28.5h7" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" />
        </svg>
      }
      @case ('bio-medical') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="8" y="9" width="26" height="20" rx="3.5" fill="#90D0E5" stroke="#191C1D" stroke-width="1.6" />
          <rect x="11.5" y="12.5" width="19" height="11.5" rx="1.5" fill="#0F5C6E" />
          <path d="M13 18.5h4l2-4 2.5 7 2-3.5h5.5" stroke="#99F5CA" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          <rect x="18" y="29" width="6" height="5" fill="#4353B3" stroke="#191C1D" stroke-width="1.5" />
          <path d="M13 34h16" stroke="#191C1D" stroke-width="1.8" stroke-linecap="round" />
          <circle cx="33" cy="31" r="8.5" fill="#D96B27" stroke="#191C1D" stroke-width="1.6" />
          <path d="M33 25.3v1.6M33 35.1v1.6M27.3 31h1.6M37.1 31h1.6M29 27l1.1 1.1M35.9 33.9l1.1 1.1M37 27l-1.1 1.1M30.1 33.9L29 35" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round" />
          <circle cx="33" cy="31" r="3.4" fill="#FFFFFF" stroke="#191C1D" stroke-width="1.5" />
        </svg>
      }
      @case ('dc-summary') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="13" y="9" width="24" height="31" rx="2.5" fill="#FFFFFF" stroke="#191C1D" stroke-width="1.5" />
          <rect x="8" y="14" width="16" height="12" rx="2.5" fill="#0F5C6E" stroke="#191C1D" stroke-width="1.4" />
          <path d="M16 17v6M13 20h6" stroke="#99F5CA" stroke-width="2" stroke-linecap="round" />
          <path d="M18 31h14M18 35h10" stroke="#4353B3" stroke-width="2" stroke-linecap="round" />
          <circle cx="31" cy="17" r="3.5" fill="#D96B27" />
        </svg>
      }
      @case ('daycare') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M8 34h32M10 34v5M38 34v5" stroke="#191C1D" stroke-width="1.8" stroke-linecap="round" />
          <rect x="10" y="27" width="28" height="7" rx="2" fill="#99F5CA" stroke="#191C1D" stroke-width="1.5" />
          <circle cx="15" cy="22.5" r="3.2" fill="#FFDBCB" stroke="#D96B27" stroke-width="1.5" />
          <path d="M20 27c2-4 10-4 14 0" fill="#1B7F5C" stroke="#191C1D" stroke-width="1.4" />
          <path d="M35 11v16M32 11h6" stroke="#0F5C6E" stroke-width="1.8" stroke-linecap="round" />
          <rect x="30.5" y="14" width="5" height="6.5" rx="1" fill="#4353B3" />
        </svg>
      }
      @case ('diagnostics-admin') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <circle cx="23" cy="15.5" r="5.5" fill="#FFDBCB" stroke="#191C1D" stroke-width="1.5" />
          <path d="M17 13.5c1-4 11-4 12 0" fill="#4353B3" stroke="#191C1D" stroke-width="1.4" />
          <path d="M11 38c0-6.5 5.4-11 12-11s12 4.5 12 11" fill="#90D0E5" stroke="#191C1D" stroke-width="1.5" />
          <path d="M20 27l3 5 3-5" stroke="#0F5C6E" stroke-width="1.6" stroke-linejoin="round" />
          <circle cx="34" cy="34" r="5.5" fill="#1B7F5C" stroke="#191C1D" stroke-width="1.4" />
          <path d="M34 31.8v4.4M31.8 34h4.4" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" />
        </svg>
      }
      @case ('diagnostics') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="10" y="9" width="28" height="22" rx="2.5" fill="#4353B3" stroke="#191C1D" stroke-width="1.5" />
          <path d="M24 13v14M18 17c2 1 10 1 12 0M17 21c3 1 11 1 14 0M19 25c2 1 8 1 10 0" stroke="#90D0E5" stroke-width="2" stroke-linecap="round" />
          <path d="M17 31v8M31 31v8M21 31v8M27 31v8" stroke="#D96B27" stroke-width="2" stroke-linecap="round" />
        </svg>
      }
      @case ('diet') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="10" y="10" width="22" height="29" rx="2.5" fill="#FFFFFF" stroke="#191C1D" stroke-width="1.5" />
          <rect x="16" y="7" width="10" height="5" rx="1.5" fill="#0F5C6E" stroke="#191C1D" stroke-width="1.4" />
          <path d="M15 19h10M15 24h8M15 29h6" stroke="#4353B3" stroke-width="1.8" stroke-linecap="round" />
          <circle cx="33" cy="30" r="7" fill="#D96B27" stroke="#191C1D" stroke-width="1.5" />
          <path d="M33 23c0-3 3-4 4-4" stroke="#1B7F5C" stroke-width="2.2" stroke-linecap="round" />
        </svg>
      }
      @case ('doctor-payout') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="8" y="10" width="19" height="13" rx="2" fill="#90D0E5" stroke="#191C1D" stroke-width="1.5" />
          <path d="M11 17h3l2-4 2 6 2-3h3" stroke="#0F5C6E" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M10 34h28M12 34v5M36 34v5" stroke="#191C1D" stroke-width="1.7" stroke-linecap="round" />
          <rect x="12" y="28" width="24" height="6" rx="1.5" fill="#4353B3" stroke="#191C1D" stroke-width="1.4" />
          <circle cx="35" cy="17" r="6" fill="#D96B27" stroke="#191C1D" stroke-width="1.4" />
          <path d="M35 14v6M33.2 15.5h3.6M33.2 18.5h3.6" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" />
        </svg>
      }
      @case ('emergency') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M7 18h20v15H7V18z" fill="#FFFFFF" stroke="#191C1D" stroke-width="1.5" stroke-linejoin="round" />
          <path d="M27 21h8l6 6v6H27V21z" fill="#90D0E5" stroke="#191C1D" stroke-width="1.5" stroke-linejoin="round" />
          <rect x="15" y="13.5" width="5" height="4.5" rx="1" fill="#D96B27" stroke="#191C1D" stroke-width="1.3" />
          <path d="M17 22v6M14 25h6" stroke="#D96B27" stroke-width="2.5" stroke-linecap="round" />
          <circle cx="14" cy="34" r="3.5" fill="#4353B3" stroke="#191C1D" stroke-width="1.5" />
          <circle cx="34" cy="34" r="3.5" fill="#4353B3" stroke="#191C1D" stroke-width="1.5" />
        </svg>
      }
      @case ('front-office') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <circle cx="29" cy="14" r="5" fill="#FFDBCB" stroke="#191C1D" stroke-width="1.5" />
          <path d="M21 29c0-4.5 3.6-8 8-8s8 3.5 8 8" fill="#1B7F5C" stroke="#191C1D" stroke-width="1.5" />
          <rect x="9" y="21" width="13" height="9" rx="1.5" fill="#90D0E5" stroke="#0F5C6E" stroke-width="1.5" />
          <rect x="7" y="30" width="34" height="9" rx="2" fill="#4353B3" stroke="#191C1D" stroke-width="1.5" />
          <path d="M19 34.5h10" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" />
        </svg>
      }
      @case ('general-items') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="17" y="9" width="14" height="12" rx="1.5" fill="#FFDBCB" stroke="#191C1D" stroke-width="1.5" />
          <path d="M22 9v5h4V9" fill="#D96B27" stroke="#191C1D" stroke-width="1.3" />
          <rect x="8" y="24" width="15" height="14" rx="1.5" fill="#90D0E5" stroke="#191C1D" stroke-width="1.5" />
          <rect x="25" y="24" width="15" height="14" rx="1.5" fill="#99F5CA" stroke="#191C1D" stroke-width="1.5" />
          <path d="M13 24v5h5v-5M30 24v5h5v-5" fill="#0F5C6E" stroke="#191C1D" stroke-width="1.3" />
        </svg>
      }
      @case ('house-keeping') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M13 22h16l-2.5 16h-11L13 22z" fill="#90D0E5" stroke="#191C1D" stroke-width="1.5" stroke-linejoin="round" />
          <path d="M11 22h20" stroke="#0F5C6E" stroke-width="2.2" stroke-linecap="round" />
          <path d="M33 10l-4 22" stroke="#D96B27" stroke-width="2.2" stroke-linecap="round" />
          <path d="M26 32h7l2 7H24l2-7z" fill="#1B7F5C" stroke="#191C1D" stroke-width="1.5" stroke-linejoin="round" />
          <path d="M16 12l1 2.5L19.5 15 17 16.5 16 19l-1-2.5L12.5 15l2.5-.5L16 12z" fill="#4353B3" />
        </svg>
      }
      @case ('icu') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="13" y="9" width="22" height="8" rx="1.5" fill="#D96B27" stroke="#191C1D" stroke-width="1.4" />
          <text x="24" y="15" text-anchor="middle" fill="#FFFFFF" font-size="6.5" font-weight="700" font-family="Poppins, sans-serif">ICU</text>
          <rect x="10" y="19" width="28" height="19" rx="2" fill="#90D0E5" stroke="#191C1D" stroke-width="1.5" />
          <circle cx="19" cy="27" r="4.2" fill="#FFFFFF" stroke="#0F5C6E" stroke-width="1.5" />
          <path d="M19 25v4M17 27h4" stroke="#1B7F5C" stroke-width="1.7" stroke-linecap="round" />
          <rect x="27" y="24" width="7" height="6" rx="1" fill="#4353B3" />
          <path d="M13 35h22" stroke="#191C1D" stroke-width="1.6" stroke-linecap="round" />
        </svg>
      }
      @case ('incident-report') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="11" y="10" width="22" height="29" rx="2.5" fill="#FFFFFF" stroke="#191C1D" stroke-width="1.5" />
          <path d="M22 15l7 12H15l7-12z" fill="#FFDBCB" stroke="#D96B27" stroke-width="1.6" stroke-linejoin="round" />
          <path d="M22 20v3.5" stroke="#D96B27" stroke-width="2" stroke-linecap="round" />
          <path d="M16 32h12" stroke="#4353B3" stroke-width="1.8" stroke-linecap="round" />
          <circle cx="34" cy="14" r="5" fill="#1B7F5C" stroke="#191C1D" stroke-width="1.4" />
          <path d="M32 14l1.5 1.5 2.5-2.5" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round" />
        </svg>
      }
      @case ('inventory') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="18" y="9" width="16" height="20" rx="2" fill="#FFFFFF" stroke="#191C1D" stroke-width="1.5" />
          <rect x="22" y="7" width="8" height="4" rx="1" fill="#4353B3" />
          <rect x="10" y="25" width="12" height="12" rx="2" fill="#90D0E5" stroke="#191C1D" stroke-width="1.5" />
          <rect x="24" y="25" width="12" height="12" rx="2" fill="#FFDBCB" stroke="#191C1D" stroke-width="1.5" />
          <path d="M22 15h8M22 19h6" stroke="#1B7F5C" stroke-width="1.8" stroke-linecap="round" />
        </svg>
      }
      @case ('ip-daycare') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="14" y="10" width="16" height="10" rx="1.5" fill="#4353B3" stroke="#191C1D" stroke-width="1.5" />
          <path d="M17 15h3l1.5-3 2 5 1.5-2h3" stroke="#99F5CA" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M9 33h30M11 33v5M37 33v5" stroke="#191C1D" stroke-width="1.7" stroke-linecap="round" />
          <rect x="11" y="26" width="26" height="7" rx="2" fill="#90D0E5" stroke="#191C1D" stroke-width="1.5" />
          <circle cx="16" cy="22" r="2.8" fill="#D96B27" />
          <path d="M35 12v14" stroke="#1B7F5C" stroke-width="2" stroke-linecap="round" />
        </svg>
      }
      @case ('kitchen') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M16 14h16l4 4H12l4-4z" fill="#90D0E5" stroke="#191C1D" stroke-width="1.5" stroke-linejoin="round" />
          <path d="M21 9v5M27 9v5" stroke="#191C1D" stroke-width="1.5" />
          <rect x="10" y="24" width="28" height="15" rx="2" fill="#FFFFFF" stroke="#191C1D" stroke-width="1.5" />
          <rect x="14" y="28" width="9" height="8" rx="1" fill="#D96B27" stroke="#191C1D" stroke-width="1.3" />
          <rect x="26" y="28" width="8" height="8" rx="1" fill="#1B7F5C" stroke="#191C1D" stroke-width="1.3" />
          <circle cx="18" cy="22" r="2" fill="#0F5C6E" />
          <circle cx="30" cy="22" r="2" fill="#4353B3" />
        </svg>
      }
      @case ('lab-medicine-admin') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <circle cx="22" cy="15" r="5.5" fill="#FFDBCB" stroke="#191C1D" stroke-width="1.5" />
          <path d="M11 38c0-6 4.8-10 11-10s11 4 11 10" fill="#4353B3" stroke="#191C1D" stroke-width="1.5" />
          <path d="M35 16l4 10h-8l4-10z" fill="#1B7F5C" stroke="#191C1D" stroke-width="1.5" stroke-linejoin="round" />
          <path d="M19 28l3 4 3-4" stroke="#FFFFFF" stroke-width="1.6" />
          <circle cx="35" cy="12" r="2.2" fill="#D96B27" />
        </svg>
      }
      @case ('lab-medicine') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M22 10l4 2-5 12-4-2 5-12z" fill="#0F5C6E" stroke="#191C1D" stroke-width="1.5" stroke-linejoin="round" />
          <path d="M25 18c6 1 9 6 9 11a9 9 0 0 1-9 9" stroke="#4353B3" stroke-width="2.4" stroke-linecap="round" />
          <rect x="11" y="36" width="24" height="4" rx="1.5" fill="#1B7F5C" stroke="#191C1D" stroke-width="1.5" />
          <path d="M13 28h12" stroke="#D96B27" stroke-width="2.2" stroke-linecap="round" />
        </svg>
      }
      @case ('linen-laundry') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M9 14h30M13 14v24M35 14v24" stroke="#191C1D" stroke-width="1.6" stroke-linecap="round" />
          <rect x="16" y="18" width="7" height="12" rx="1.5" fill="#90D0E5" stroke="#0F5C6E" stroke-width="1.4" />
          <rect x="25" y="18" width="7" height="12" rx="1.5" fill="#FFDBCB" stroke="#D96B27" stroke-width="1.4" />
          <path d="M16 35h16l2 4H14l2-4z" fill="#1B7F5C" stroke="#191C1D" stroke-width="1.4" stroke-linejoin="round" />
        </svg>
      }
      @case ('masters') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="9" y="11" width="26" height="20" rx="2.5" fill="#FFFFFF" stroke="#191C1D" stroke-width="1.5" />
          <path d="M9 17h26" stroke="#191C1D" stroke-width="1.5" />
          <circle cx="13" cy="14" r="1.4" fill="#D96B27" />
          <circle cx="17" cy="14" r="1.4" fill="#1B7F5C" />
          <circle cx="21" cy="14" r="1.4" fill="#4353B3" />
          <circle cx="32" cy="31" r="7" fill="#90D0E5" stroke="#0F5C6E" stroke-width="1.8" />
          <circle cx="32" cy="31" r="2.8" fill="#0F5C6E" />
        </svg>
      }
      @case ('mis-report') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="11" y="8" width="26" height="32" rx="2.5" fill="#FFFFFF" stroke="#191C1D" stroke-width="1.5" />
          <circle cx="21" cy="19" r="5" fill="#FFDBCB" stroke="#D96B27" stroke-width="1.5" />
          <path d="M21 14v5h5" stroke="#D96B27" stroke-width="1.5" />
          <rect x="16" y="29" width="3.5" height="6" rx="0.5" fill="#0F5C6E" />
          <rect x="22" y="26" width="3.5" height="9" rx="0.5" fill="#1B7F5C" />
          <rect x="28" y="23" width="3.5" height="12" rx="0.5" fill="#4353B3" />
        </svg>
      }
      @case ('mrd') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M9 14h10l3 3h16v18a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V14z" fill="#99F5CA" stroke="#191C1D" stroke-width="1.5" stroke-linejoin="round" />
          <rect x="15" y="21" width="22" height="14" rx="2" fill="#0F5C6E" stroke="#191C1D" stroke-width="1.5" />
          <path d="M22 28h8" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" />
          <circle cx="33" cy="13" r="3.8" fill="#D96B27" />
        </svg>
      }
      @case ('nursing') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M17 12h14l-1.5 5h-11L17 12z" fill="#FFFFFF" stroke="#191C1D" stroke-width="1.5" stroke-linejoin="round" />
          <path d="M24 13.5v2M23 14.5h2" stroke="#D96B27" stroke-width="1.6" stroke-linecap="round" />
          <circle cx="24" cy="21" r="5" fill="#FFDBCB" stroke="#191C1D" stroke-width="1.5" />
          <path d="M13 38c0-6 4.9-10 11-10s11 4 11 10" fill="#1B7F5C" stroke="#191C1D" stroke-width="1.5" />
          <path d="M21 28l3 4 3-4" fill="#FFFFFF" />
        </svg>
      }
      @case ('opd-nursing') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <circle cx="24" cy="14" r="4.5" fill="#FFDBCB" stroke="#191C1D" stroke-width="1.5" />
          <circle cx="13" cy="19" r="3.5" fill="#90D0E5" stroke="#191C1D" stroke-width="1.4" />
          <circle cx="35" cy="19" r="3.5" fill="#99F5CA" stroke="#191C1D" stroke-width="1.4" />
          <path d="M8 35c0-4 2.5-7 6-7M40 35c0-4-2.5-7-6-7" stroke="#4353B3" stroke-width="1.8" stroke-linecap="round" />
          <path d="M15 37c0-5.5 4-9.5 9-9.5s9 4 9 9.5" fill="#0F5C6E" stroke="#191C1D" stroke-width="1.5" />
          <path d="M24 31v4M22 33h4" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round" />
        </svg>
      }
      @case ('operation-theatre') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M12 15a5 5 0 0 1 8-2l-6 6a5 5 0 0 1-2-4zM36 15a5 5 0 0 0-8-2l6 6a5 5 0 0 0 2-4z" fill="#D96B27" stroke="#191C1D" stroke-width="1.4" />
          <path d="M18 10h12M24 10v5" stroke="#191C1D" stroke-width="1.5" stroke-linecap="round" />
          <rect x="11" y="27" width="26" height="5.5" rx="1.5" fill="#0F5C6E" stroke="#191C1D" stroke-width="1.5" />
          <path d="M24 32.5v6.5M17 39h14" stroke="#4353B3" stroke-width="2.2" stroke-linecap="round" />
        </svg>
      }
      @case ('outreach') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="6" fill="#1B7F5C" stroke="#191C1D" stroke-width="1.5" />
          <path d="M24 18v-7M24 37v-7M18 24h-7M37 24h-7M19.8 19.8l-5-5M33.2 33.2l-5-5M28.2 19.8l5-5M14.8 33.2l5-5" stroke="#191C1D" stroke-width="1.4" stroke-linecap="round" />
          <circle cx="24" cy="9" r="2.8" fill="#0F5C6E" />
          <circle cx="24" cy="39" r="2.8" fill="#0F5C6E" />
          <circle cx="9" cy="24" r="2.8" fill="#D96B27" />
          <circle cx="39" cy="24" r="2.8" fill="#D96B27" />
          <circle cx="13" cy="13" r="2.8" fill="#4353B3" />
          <circle cx="35" cy="35" r="2.8" fill="#4353B3" />
        </svg>
      }
      @case ('package-plans') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M10 21a14 14 0 0 1 28 0H10z" fill="#1B7F5C" stroke="#191C1D" stroke-width="1.5" stroke-linejoin="round" />
          <path d="M24 21v5" stroke="#191C1D" stroke-width="1.5" />
          <circle cx="15" cy="29" r="2.4" fill="#0F5C6E" />
          <circle cx="21" cy="29" r="2.4" fill="#4353B3" />
          <circle cx="27" cy="29" r="2.4" fill="#D96B27" />
          <circle cx="33" cy="29" r="2.4" fill="#1B7F5C" />
          <path d="M12 38v-4h6v4M18 38v-4h6v4M24 38v-4h6v4M30 38v-4h6v4" stroke="#191C1D" stroke-width="1.5" stroke-linejoin="round" />
        </svg>
      }
      @case ('pharmacy') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="13" y="9" width="14" height="5" rx="1.2" fill="#D96B27" stroke="#191C1D" stroke-width="1.5" />
          <rect x="11" y="14" width="18" height="24" rx="2.5" fill="#FFFFFF" stroke="#191C1D" stroke-width="1.5" />
          <rect x="14" y="19" width="12" height="12" rx="1.5" fill="#99F5CA" />
          <path d="M20 22v6M17 25h6" stroke="#0F5C6E" stroke-width="2.2" stroke-linecap="round" />
          <rect x="27" y="29" width="12" height="6" rx="3" transform="rotate(-25 27 29)" fill="#4353B3" stroke="#191C1D" stroke-width="1.4" />
        </svg>
      }
      @case ('physician') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <circle cx="24" cy="15" r="5.5" fill="#FFDBCB" stroke="#191C1D" stroke-width="1.5" />
          <path d="M12 38c0-6.5 5.4-11 12-11s12 4.5 12 11" fill="#90D0E5" stroke="#191C1D" stroke-width="1.5" />
          <path d="M19 28v5a5 5 0 0 0 10 0v-5" stroke="#0F5C6E" stroke-width="2" stroke-linecap="round" />
          <circle cx="29" cy="34" r="2.5" fill="#D96B27" />
        </svg>
      }
      @case ('queue-tree') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <circle cx="17" cy="17" r="4.5" fill="#1B7F5C" stroke="#191C1D" stroke-width="1.5" />
          <path d="M10 35c0-4.5 3.1-8 7-8s7 3.5 7 8" fill="#99F5CA" stroke="#191C1D" stroke-width="1.5" />
          <circle cx="27" cy="17" r="3" fill="#90D0E5" stroke="#0F5C6E" stroke-width="1.4" />
          <circle cx="34.5" cy="17" r="3" fill="#FFDBCB" stroke="#D96B27" stroke-width="1.4" />
          <circle cx="31" cy="24.5" r="3" fill="#4353B3" stroke="#191C1D" stroke-width="1.3" />
        </svg>
      }
      @case ('rehabilitation') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <circle cx="16" cy="13" r="3.5" fill="#0F5C6E" stroke="#191C1D" stroke-width="1.4" />
          <circle cx="28" cy="15" r="3.5" fill="#D96B27" stroke="#191C1D" stroke-width="1.4" />
          <path d="M14 20l4 8v10M14 28l-2 10M27 21l2 9v8" stroke="#191C1D" stroke-width="1.8" stroke-linecap="round" />
          <path d="M18 22h8" stroke="#1B7F5C" stroke-width="2.2" stroke-linecap="round" />
          <path d="M32 23h5l2 15M32 23v15" stroke="#4353B3" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      }
      @case ('security') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M15 15h18l-2-5H17l-2 5z" fill="#4353B3" stroke="#191C1D" stroke-width="1.5" stroke-linejoin="round" />
          <circle cx="24" cy="21" r="5" fill="#FFDBCB" stroke="#191C1D" stroke-width="1.5" />
          <path d="M13 38c0-6 4.9-10 11-10s11 4 11 10" fill="#0F5C6E" stroke="#191C1D" stroke-width="1.5" />
          <circle cx="29" cy="33" r="2.2" fill="#99F5CA" />
        </svg>
      }
      @case ('sample-collection') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="9" y="16" width="30" height="4" rx="1" fill="#4353B3" stroke="#191C1D" stroke-width="1.4" />
          <rect x="13" y="11" width="5" height="23" rx="2.5" fill="#FFDBCB" stroke="#191C1D" stroke-width="1.4" />
          <rect x="21.5" y="11" width="5" height="23" rx="2.5" fill="#90D0E5" stroke="#191C1D" stroke-width="1.4" />
          <rect x="30" y="11" width="5" height="23" rx="2.5" fill="#99F5CA" stroke="#191C1D" stroke-width="1.4" />
          <rect x="14" y="23" width="3" height="9" rx="1" fill="#D96B27" />
          <rect x="22.5" y="21" width="3" height="11" rx="1" fill="#0F5C6E" />
          <rect x="31" y="25" width="3" height="7" rx="1" fill="#1B7F5C" />
          <path d="M9 36h30" stroke="#191C1D" stroke-width="1.8" stroke-linecap="round" />
        </svg>
      }
      @case ('template') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="10" y="10" width="28" height="28" rx="2.5" fill="#FFFFFF" stroke="#191C1D" stroke-width="1.5" />
          <rect x="14" y="15" width="8" height="9" rx="1.2" fill="#0F5C6E" />
          <path d="M16 18h4M18 18v4" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" />
          <rect x="25" y="15" width="9" height="9" rx="1.2" fill="#D96B27" />
          <rect x="14" y="27" width="9" height="6" rx="1.2" fill="#4353B3" />
          <path d="M26 28h8M26 32h6" stroke="#1B7F5C" stroke-width="1.8" stroke-linecap="round" />
        </svg>
      }
      @case ('transfusion-medicine') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="18" y="9" width="16" height="19" rx="3" fill="#FFDBCB" stroke="#191C1D" stroke-width="1.5" />
          <rect x="21" y="14" width="10" height="8" rx="1.2" fill="#D96B27" />
          <path d="M26 16v4M24 18h4" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" />
          <path d="M26 28v5c0 3-4 4-8 4h-6" stroke="#0F5C6E" stroke-width="2" stroke-linecap="round" />
          <circle cx="12" cy="37" r="3.2" fill="#1B7F5C" />
        </svg>
      }
      @case ('walletree') {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M12 17l16-6 4 6" fill="#99F5CA" stroke="#1B7F5C" stroke-width="1.6" stroke-linejoin="round" />
          <rect x="10" y="17" width="26" height="20" rx="2.5" fill="#4353B3" stroke="#191C1D" stroke-width="1.5" />
          <rect x="27" y="23" width="11" height="8" rx="1.5" fill="#D96B27" stroke="#191C1D" stroke-width="1.4" />
          <circle cx="31" cy="27" r="1.6" fill="#FFFFFF" />
        </svg>
      }
      @default {
        <svg viewBox="0 0 48 48" class="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="10" y="10" width="28" height="28" rx="6" fill="#0F5C6E" stroke="#191C1D" stroke-width="1.5" />
          <path d="M24 17v14M17 24h14" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" />
        </svg>
      }
    }
  `,
})
export class ModuleIcon {
  readonly moduleId = input.required<string>();
}
