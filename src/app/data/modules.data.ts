export type ModuleCategory =
  | 'all'
  | 'clinical'
  | 'diagnostics'
  | 'pharmacy'
  | 'billing'
  | 'admin';

export interface CategoryMeta {
  id: ModuleCategory;
  label: string;
  count: number;
  dotColorClass: string;
  pillClasses: string;
}

export interface HospitalModule {
  id: string;
  name: string;
  category: Exclude<ModuleCategory, 'all'>;
  tileGradient: string;
  hoverShadow: string;
  department: string;
  summary: string;
  primaryActionLabel: string;
  metrics: { label: string; value: string }[];
  queueTitle: string;
  records: {
    refId: string;
    subject: string;
    detail: string;
    timestamp: string;
    status: string;
    tone: 'teal' | 'emerald' | 'coral' | 'indigo';
  }[];
}

export interface FacilityOption {
  id: string;
  name: string;
  shortName: string;
  location: string;
  bedsLabel: string;
}

export interface BannerSlide {
  id: number;
  imageUrl: string;
  imageAlt: string;
  topLeftBadge: string;
  topLeftBadgeClass: string;
  topLeftDotClass: string;
  topRightIcon: string;
  topRightIconClass: string;
  topRightLabel: string;
  overlayGradientClass: string;
  headline: string;
  description: string;
  tags: { icon: string; label: string; colorClass: string; borderClass: string }[];
  kpiValue: string;
  kpiLabel: string;
  kpiValueColorClass: string;
  kpiBorderClass: string;
  dotColorClass: string;
}

export const PARTNER_HOSPITAL_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCB2Qet-KE4IY767G1Frpiewx00HTjvOagHK7S0Nj7G4MSeWHsYvUo95pPKtemdE5mRtEsXE-c1diGySBOmvhKdbmA_74U6NcVbWtHdcHziPilqZiuJsCnsY5jh8BLt5j-vNEtjDxqnBlp7SXwHRolQ7dPMXTDdrNjuDvKmovsJrBtJ8stamysxvphwm2YIszyL2Zvt2n3QemlZ7lxS9o256pmE2QMNurt_EddjhBAEvOBxfjY9EFDe3IVbyCbiog';

export const FACILITIES: FacilityOption[] = [
  {
    id: 'arogya-delhi',
    name: 'Arogya Multi-Specialty Hospital',
    shortName: 'Arogya Multi-Specialty',
    location: 'Connected Care Network • New Delhi',
    bedsLabel: '500+ Beds • NABH Accredited',
  },
  {
    id: 'sit-trio',
    name: 'SIT Trio Tree Hospital',
    shortName: 'SIT Trio Tree',
    location: 'Integrated Care Hub • Gurugram',
    bedsLabel: '320 Beds • NABL Certified',
  },
  {
    id: 'arogya-cardiac',
    name: 'Arogya Cardiac & Critical Wing',
    shortName: 'Arogya Cardiac Wing',
    location: 'Specialty Heart Center • New Delhi',
    bedsLabel: '180 ICU Beds • 24/7 Cath Lab',
  },
];

export const LOGIN_BANNER_SLIDES: BannerSlide[] = [
  {
    id: 0,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBPnJMG-713FzFuNKZMW-duTJsMaJbayRvMI02bGenhcwl8JavSBDDuNsUK4BgDBKTBPcG5lK_Fo1t9oAGP2DCheKfpCwR2rfUxDk753iM4Av6VdIbomuhhSipcH4hBvUuxJsbv5Z-DKm3jK_aVeYbAUc7YgjznHzeqddmbSjnej9NP3eOfsvYa9rC_Jra_Pys4kF0ZGRC_BUAW9nCp3sBZco4eiqHJ9WH1u81F-Id-tsEsY50ipRy5JqgDtHZY2M4',
    imageAlt: 'Arogya Multi-Specialty Hospital main glass building exterior in morning light',
    topLeftBadge: 'Enterprise HIS Campus',
    topLeftBadgeClass: 'bg-light-primary text-light-on-primary',
    topLeftDotClass: 'bg-light-secondary-container',
    topRightIcon: 'apartment',
    topRightIconClass: 'text-emerald-accent',
    topRightLabel: '500+ Beds • NABH Accredited',
    overlayGradientClass: 'from-teal-tint/95 via-emerald-tint/95 to-indigo-tint/95',
    headline: 'An Enterprise Hospital Information System',
    description:
      'Transforming healthcare workflow across every department through effortless, efficient, and quality-driven product innovation.',
    tags: [
      {
        icon: 'medical_services',
        label: 'OPD & IPD',
        colorClass: 'text-teal-accent',
        borderClass: 'border-teal-accent/20',
      },
      {
        icon: 'medication',
        label: 'Smart Pharmacy',
        colorClass: 'text-light-secondary',
        borderClass: 'border-emerald-accent/20',
      },
      {
        icon: 'biotech',
        label: 'Lab & Radiology',
        colorClass: 'text-light-tertiary',
        borderClass: 'border-coral-accent/20',
      },
    ],
    kpiValue: '98.4%',
    kpiLabel: 'Patient Satisfaction',
    kpiValueColorClass: 'text-teal-accent',
    kpiBorderClass: 'border-teal-accent/25',
    dotColorClass: 'bg-teal-accent',
  },
  {
    id: 1,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrA6BklqrHg9Q3wYLzGTPMfVGn2G1VapdCEV3ZSYPYSh6pIWq4VV-L-dONGsmoPQIQhZaO2Pb_DTwR8AS_EpusQumJ6Js1ml7sXMxDgdwSVsI7RWLic67GqsUODdeRTtqxrShRFjDQi8NcXS1m9lsolOCENy196dnvufnZCZuTv3LoARDfC5zPyrcDlRA0OLoV7iK-kkxdgtaOLjyRLUIzWqZ00tF44wxmrv51XzHCkS_4msLwwg_pmabSWEBb0R8YQ',
    imageAlt: 'Hospital cardiac and emergency care building exterior illuminated at dusk',
    topLeftBadge: '24/7 Cardiac & Emergency',
    topLeftBadgeClass: 'bg-light-tertiary text-light-on-tertiary',
    topLeftDotClass: 'bg-coral-tint',
    topRightIcon: 'emergency',
    topRightIconClass: 'text-coral-accent',
    topRightLabel: 'Rapid Trauma & Cath Lab',
    overlayGradientClass: 'from-coral-tint/95 via-light-surface-container-lowest/95 to-indigo-tint/95',
    headline: 'Advanced Cardiac & Critical Care Wing',
    description:
      'Real-time ICU bed availability, rapid emergency triage, and unified critical diagnostics across every floor.',
    tags: [
      {
        icon: 'monitor_heart',
        label: 'ICU Telemetry',
        colorClass: 'text-light-tertiary',
        borderClass: 'border-coral-accent/20',
      },
      {
        icon: 'local_shipping',
        label: '24x7 Ambulance',
        colorClass: 'text-teal-accent',
        borderClass: 'border-teal-accent/20',
      },
      {
        icon: 'calendar_clock',
        label: 'OT Scheduling',
        colorClass: 'text-indigo-accent',
        borderClass: 'border-indigo-accent/20',
      },
    ],
    kpiValue: '< 4 min',
    kpiLabel: 'Emergency Triage',
    kpiValueColorClass: 'text-light-tertiary',
    kpiBorderClass: 'border-coral-accent/25',
    dotColorClass: 'bg-coral-accent',
  },
  {
    id: 2,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCZGXH_vQHRwyYgks2rnFd02hvTijtkJ3TY2r89Z4-93nZwuc8TgnmyvPIbyZ1igsyQkQYXulGbGC_VrRkI7rEjNbvutACI8yS4AMt8tC1i7AhuPcHvnGG-wBMsa5_BL8IeN4hedKwILJqw78_wo8Y58guLO_ogAz6FsA8-lHfZjWrKbQcpkjuo2j-TY6SS_Nv4OOx5HfCIsq7CJltRJYRlbgrTsjsshhyUEPTyH9NoI1-8pjvh1PXE3JPz3jmaPUk',
    imageAlt: 'Sunlit hospital outpatient and wellness pavilion surrounded by greenery',
    topLeftBadge: 'OPD & Family Wellness',
    topLeftBadgeClass: 'bg-indigo-accent text-light-on-primary',
    topLeftDotClass: 'bg-indigo-tint',
    topRightIcon: 'qr_code_scanner',
    topRightIconClass: 'text-indigo-accent',
    topRightLabel: '100% Paperless Check-In',
    overlayGradientClass: 'from-indigo-tint/95 via-teal-tint/95 to-emerald-tint/95',
    headline: 'Seamless Outpatient & Wellness Pavilion',
    description:
      'Instant digital check-in, e-prescriptions, and connected follow-up scheduling for every family.',
    tags: [
      {
        icon: 'tv',
        label: 'Queue Display',
        colorClass: 'text-indigo-accent',
        borderClass: 'border-indigo-accent/20',
      },
      {
        icon: 'prescriptions',
        label: 'E-Prescriptions',
        colorClass: 'text-light-secondary',
        borderClass: 'border-emerald-accent/20',
      },
      {
        icon: 'patient_list',
        label: 'Patient Portal',
        colorClass: 'text-teal-accent',
        borderClass: 'border-teal-accent/20',
      },
    ],
    kpiValue: '100%',
    kpiLabel: 'Paperless OPD',
    kpiValueColorClass: 'text-indigo-accent',
    kpiBorderClass: 'border-indigo-accent/25',
    dotColorClass: 'bg-indigo-accent',
  },
];

export const CATEGORY_FILTERS: CategoryMeta[] = [
  {
    id: 'all',
    label: 'All Modules',
    count: 41,
    dotColorClass: 'bg-light-on-primary',
    pillClasses: 'bg-light-primary text-light-on-primary shadow-sm',
  },
  {
    id: 'clinical',
    label: 'Clinical & Care',
    count: 13,
    dotColorClass: 'bg-teal-accent',
    pillClasses:
      'bg-teal-tint/70 text-teal-accent border border-teal-accent/25 hover:bg-teal-tint',
  },
  {
    id: 'diagnostics',
    label: 'Diagnostics & Lab',
    count: 7,
    dotColorClass: 'bg-indigo-accent',
    pillClasses:
      'bg-indigo-tint/70 text-indigo-accent border border-indigo-accent/25 hover:bg-indigo-tint',
  },
  {
    id: 'pharmacy',
    label: 'Pharmacy & Supply',
    count: 8,
    dotColorClass: 'bg-emerald-accent',
    pillClasses:
      'bg-emerald-tint/70 text-light-secondary border border-emerald-accent/25 hover:bg-emerald-tint',
  },
  {
    id: 'billing',
    label: 'Billing & Finance',
    count: 5,
    dotColorClass: 'bg-coral-accent',
    pillClasses:
      'bg-coral-tint/70 text-light-tertiary border border-coral-accent/25 hover:bg-coral-tint',
  },
  {
    id: 'admin',
    label: 'Admin & Ops',
    count: 8,
    dotColorClass: 'bg-light-outline',
    pillClasses:
      'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/70 hover:bg-light-surface-container',
  },
];

interface RawModuleSeed {
  id: string;
  name: string;
  category: Exclude<ModuleCategory, 'all'>;
  tileGradient: string;
  hoverShadow: string;
  department: string;
  summary: string;
  primaryActionLabel: string;
}

const RAW_MODULES: RawModuleSeed[] = [
  {
    id: 'adt',
    name: 'ADT',
    category: 'clinical',
    tileGradient: 'from-teal-tint via-emerald-tint/70 to-indigo-tint/60',
    hoverShadow: 'hover:shadow-teal-accent/15',
    department: 'Admission, Discharge & Transfer',
    summary: 'Manage inpatient bed allocation, ward transfers, and census tracking across floors.',
    primaryActionLabel: 'New Admission',
  },
  {
    id: 'ar',
    name: 'A/R',
    category: 'billing',
    tileGradient: 'from-coral-tint via-indigo-tint/60 to-teal-tint/50',
    hoverShadow: 'hover:shadow-coral-accent/15',
    department: 'Accounts Receivable & TPA',
    summary: 'Track corporate claims, TPA settlements, aging buckets, and credit reconciliations.',
    primaryActionLabel: 'Record Remittance',
  },
  {
    id: 'asset-management',
    name: 'Asset Management',
    category: 'pharmacy',
    tileGradient: 'from-emerald-tint via-teal-tint/70 to-indigo-tint/50',
    hoverShadow: 'hover:shadow-emerald-accent/15',
    department: 'Hospital Asset Registry',
    summary: 'Monitor fixed hospital equipment lifecycle, depreciation, and departmental custody.',
    primaryActionLabel: 'Register Asset',
  },
  {
    id: 'billing',
    name: 'Billing',
    category: 'billing',
    tileGradient: 'from-coral-tint via-emerald-tint/60 to-teal-tint/50',
    hoverShadow: 'hover:shadow-coral-accent/15',
    department: 'OPD & IPD Revenue Counter',
    summary: 'Generate itemized patient invoices, apply tariff plans, and process multi-mode payments.',
    primaryActionLabel: 'Generate Invoice',
  },
  {
    id: 'bio-bank',
    name: 'Bio Bank',
    category: 'diagnostics',
    tileGradient: 'from-coral-tint via-indigo-tint/60 to-emerald-tint/50',
    hoverShadow: 'hover:shadow-indigo-accent/15',
    department: 'Cryo & Specimen Repository',
    summary: 'Catalog cryo-preserved specimens, temperature logs, and research consent records.',
    primaryActionLabel: 'Log Specimen',
  },
  {
    id: 'bio-medical',
    name: 'Bio Medical',
    category: 'pharmacy',
    tileGradient: 'from-teal-tint via-coral-tint/60 to-emerald-tint/60',
    hoverShadow: 'hover:shadow-emerald-accent/15',
    department: 'Biomedical Engineering',
    summary: 'Schedule preventive calibration, breakdown tickets, and AMC compliance checks.',
    primaryActionLabel: 'Log Maintenance',
  },
  {
    id: 'dc-summary',
    name: 'D/C Summary',
    category: 'clinical',
    tileGradient: 'from-indigo-tint via-teal-tint/70 to-emerald-tint/60',
    hoverShadow: 'hover:shadow-teal-accent/15',
    department: 'Clinical Discharge Documentation',
    summary: 'Prepare structured discharge summaries, medication reconciliation, and follow-up plans.',
    primaryActionLabel: 'Draft Summary',
  },
  {
    id: 'daycare',
    name: 'DayCare',
    category: 'clinical',
    tileGradient: 'from-emerald-tint via-teal-tint/70 to-coral-tint/50',
    hoverShadow: 'hover:shadow-teal-accent/15',
    department: 'Short-Stay DayCare Unit',
    summary: 'Coordinate same-day infusion, minor procedures, and post-observation discharge.',
    primaryActionLabel: 'Assign Bay',
  },
  {
    id: 'diagnostics-admin',
    name: 'Diagnostics Admin',
    category: 'diagnostics',
    tileGradient: 'from-indigo-tint via-teal-tint/60 to-emerald-tint/60',
    hoverShadow: 'hover:shadow-indigo-accent/15',
    department: 'Radiology & Imaging Configuration',
    summary: 'Configure modality schedules, radiologist rosters, and reporting turnaround SLAs.',
    primaryActionLabel: 'Update Modality',
  },
  {
    id: 'diagnostics',
    name: 'Diagnostics',
    category: 'diagnostics',
    tileGradient: 'from-indigo-tint via-coral-tint/50 to-teal-tint/60',
    hoverShadow: 'hover:shadow-indigo-accent/15',
    department: 'Radiology & Imaging Worklist',
    summary: 'Review CT, MRI, X-ray, and ultrasound orders with integrated PACS study statuses.',
    primaryActionLabel: 'New Order',
  },
  {
    id: 'diet',
    name: 'Diet',
    category: 'pharmacy',
    tileGradient: 'from-emerald-tint via-coral-tint/60 to-teal-tint/50',
    hoverShadow: 'hover:shadow-emerald-accent/15',
    department: 'Clinical Nutrition & Dietetics',
    summary: 'Prescribe therapeutic ward meal plans aligned with allergies and metabolic targets.',
    primaryActionLabel: 'Assign Meal Plan',
  },
  {
    id: 'doctor-payout',
    name: 'Doctor Payout',
    category: 'billing',
    tileGradient: 'from-coral-tint via-indigo-tint/60 to-emerald-tint/50',
    hoverShadow: 'hover:shadow-coral-accent/15',
    department: 'Consultant Honorarium & Shares',
    summary: 'Calculate consultant consultation shares, surgical fee splits, and monthly statements.',
    primaryActionLabel: 'Run Settlement',
  },
  {
    id: 'emergency',
    name: 'Emergency',
    category: 'clinical',
    tileGradient: 'from-coral-tint via-teal-tint/60 to-indigo-tint/50',
    hoverShadow: 'hover:shadow-teal-accent/15',
    department: 'Trauma & Emergency Triage',
    summary: 'Rapid triage categorization, resuscitation bay status, and MLC incident intake.',
    primaryActionLabel: 'Triage Intake',
  },
  {
    id: 'front-office',
    name: 'Front Office',
    category: 'admin',
    tileGradient: 'from-teal-tint via-emerald-tint/60 to-indigo-tint/60',
    hoverShadow: 'hover:shadow-indigo-accent/15',
    department: 'Patient Registration & Appointments',
    summary: 'Create UHID profiles, manage walk-in queues, and schedule specialist appointments.',
    primaryActionLabel: 'Register Patient',
  },
  {
    id: 'general-items',
    name: 'General Items',
    category: 'pharmacy',
    tileGradient: 'from-coral-tint via-teal-tint/60 to-emerald-tint/60',
    hoverShadow: 'hover:shadow-emerald-accent/15',
    department: 'Non-Medical Consumables Store',
    summary: 'Issue stationery, ward disposables, and housekeeping supplies via indent requests.',
    primaryActionLabel: 'Issue Indent',
  },
  {
    id: 'house-keeping',
    name: 'House Keeping',
    category: 'admin',
    tileGradient: 'from-emerald-tint via-teal-tint/60 to-indigo-tint/60',
    hoverShadow: 'hover:shadow-indigo-accent/15',
    department: 'Sanitation & Bed Turnaround',
    summary: 'Track post-discharge bed sanitization, infection control checklists, and zone sign-offs.',
    primaryActionLabel: 'Assign Turnover',
  },
  {
    id: 'icu',
    name: 'ICU',
    category: 'clinical',
    tileGradient: 'from-coral-tint via-teal-tint/70 to-indigo-tint/60',
    hoverShadow: 'hover:shadow-teal-accent/15',
    department: 'Intensive Care Unit',
    summary: 'Monitor ventilator occupancy, critical vitals flow sheets, and hourly nursing charts.',
    primaryActionLabel: 'Log ICU Observation',
  },
  {
    id: 'incident-report',
    name: 'Incident Report',
    category: 'admin',
    tileGradient: 'from-coral-tint via-indigo-tint/60 to-emerald-tint/50',
    hoverShadow: 'hover:shadow-indigo-accent/15',
    department: 'Quality & Patient Safety',
    summary: 'Record safety events, root-cause investigations, and NABH corrective action plans.',
    primaryActionLabel: 'File Incident',
  },
  {
    id: 'inventory',
    name: 'Inventory',
    category: 'pharmacy',
    tileGradient: 'from-indigo-tint via-teal-tint/60 to-coral-tint/60',
    hoverShadow: 'hover:shadow-emerald-accent/15',
    department: 'Central Stores & Procurement',
    summary: 'Manage vendor purchase orders, GRN verification, and minimum stock reorder alerts.',
    primaryActionLabel: 'Create PO',
  },
  {
    id: 'ip-daycare',
    name: 'IP Daycare',
    category: 'clinical',
    tileGradient: 'from-teal-tint via-indigo-tint/60 to-emerald-tint/60',
    hoverShadow: 'hover:shadow-teal-accent/15',
    department: 'Inpatient Daycare Procedures',
    summary: 'Bridge day-procedure workflows with inpatient clinical orders and discharge billing.',
    primaryActionLabel: 'Start Procedure',
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    category: 'pharmacy',
    tileGradient: 'from-coral-tint via-emerald-tint/60 to-teal-tint/50',
    hoverShadow: 'hover:shadow-emerald-accent/15',
    department: 'Central Dietary Kitchen',
    summary: 'Aggregate ward meal trays, special diet preparation batches, and tray dispatch times.',
    primaryActionLabel: 'Dispatch Trays',
  },
  {
    id: 'lab-medicine-admin',
    name: 'Lab Medicine Admin',
    category: 'diagnostics',
    tileGradient: 'from-indigo-tint via-emerald-tint/60 to-coral-tint/50',
    hoverShadow: 'hover:shadow-indigo-accent/15',
    department: 'Pathology Master & QC',
    summary: 'Maintain reference ranges, analyzer interfaces, and daily internal quality control.',
    primaryActionLabel: 'Verify QC Run',
  },
  {
    id: 'lab-medicine',
    name: 'Lab Medicine',
    category: 'diagnostics',
    tileGradient: 'from-emerald-tint via-indigo-tint/60 to-teal-tint/60',
    hoverShadow: 'hover:shadow-indigo-accent/15',
    department: 'Clinical Pathology & Biochemistry',
    summary: 'Process hematology, biochemistry, and microbiology results with critical value alerts.',
    primaryActionLabel: 'Authorize Report',
  },
  {
    id: 'linen-laundry',
    name: 'Linen Laundry',
    category: 'pharmacy',
    tileGradient: 'from-teal-tint via-coral-tint/60 to-emerald-tint/60',
    hoverShadow: 'hover:shadow-emerald-accent/15',
    department: 'CSSD & Ward Linen Cycle',
    summary: 'Track soiled collection, autoclave sterilization batches, and clean ward linen par.',
    primaryActionLabel: 'Issue Linen Batch',
  },
  {
    id: 'masters',
    name: 'Masters',
    category: 'admin',
    tileGradient: 'from-indigo-tint via-teal-tint/60 to-coral-tint/50',
    hoverShadow: 'hover:shadow-indigo-accent/15',
    department: 'Enterprise System Masters',
    summary: 'Configure hospital departments, service tariffs, wards, and clinical dictionaries.',
    primaryActionLabel: 'Add Master Entry',
  },
  {
    id: 'mis-report',
    name: 'MIS Report',
    category: 'admin',
    tileGradient: 'from-teal-tint via-indigo-tint/60 to-coral-tint/50',
    hoverShadow: 'hover:shadow-indigo-accent/15',
    department: 'Executive Analytics & Census',
    summary: 'Review occupancy rate, ALOS, department revenue mix, and operational KPIs.',
    primaryActionLabel: 'Export Report',
  },
  {
    id: 'mrd',
    name: 'MRD',
    category: 'admin',
    tileGradient: 'from-emerald-tint via-teal-tint/60 to-coral-tint/50',
    hoverShadow: 'hover:shadow-indigo-accent/15',
    department: 'Medical Records Department',
    summary: 'Manage ICD-10 coding, case-file archival tracking, and medico-legal record requests.',
    primaryActionLabel: 'Code Case File',
  },
  {
    id: 'nursing',
    name: 'Nursing',
    category: 'clinical',
    tileGradient: 'from-emerald-tint via-coral-tint/60 to-teal-tint/50',
    hoverShadow: 'hover:shadow-teal-accent/15',
    department: 'Inpatient Ward Nursing Station',
    summary: 'Administer e-MAR medications, shift handover notes, and ward care plans.',
    primaryActionLabel: 'Record MAR Dose',
  },
  {
    id: 'opd-nursing',
    name: 'OPD Nursing',
    category: 'clinical',
    tileGradient: 'from-teal-tint via-indigo-tint/60 to-coral-tint/50',
    hoverShadow: 'hover:shadow-teal-accent/15',
    department: 'Outpatient Vitals & Assessment',
    summary: 'Capture pre-consultation vitals, pain scores, and immunization checklists.',
    primaryActionLabel: 'Log OPD Vitals',
  },
  {
    id: 'operation-theatre',
    name: 'Operation Theatre',
    category: 'clinical',
    tileGradient: 'from-indigo-tint via-coral-tint/60 to-teal-tint/60',
    hoverShadow: 'hover:shadow-teal-accent/15',
    department: 'Surgical Suites & Pre-Op',
    summary: 'Coordinate OT suite bookings, WHO surgical safety checklists, and anesthesia notes.',
    primaryActionLabel: 'Schedule Surgery',
  },
  {
    id: 'outreach',
    name: 'Outreach',
    category: 'clinical',
    tileGradient: 'from-emerald-tint via-teal-tint/60 to-indigo-tint/60',
    hoverShadow: 'hover:shadow-teal-accent/15',
    department: 'Community Camps & Home Care',
    summary: 'Manage mobile health camps, home sample visits, and referral follow-up drives.',
    primaryActionLabel: 'Add Camp Visit',
  },
  {
    id: 'package-plans',
    name: 'Package & Plans',
    category: 'billing',
    tileGradient: 'from-emerald-tint via-teal-tint/60 to-coral-tint/60',
    hoverShadow: 'hover:shadow-coral-accent/15',
    department: 'Health Check & Surgical Bundles',
    summary: 'Configure bundled surgery packages, corporate wellness plans, and inclusion rules.',
    primaryActionLabel: 'Create Package',
  },
  {
    id: 'pharmacy',
    name: 'Pharmacy',
    category: 'pharmacy',
    tileGradient: 'from-emerald-tint via-coral-tint/60 to-indigo-tint/50',
    hoverShadow: 'hover:shadow-emerald-accent/15',
    department: 'OPD & IPD Dispensing Pharmacy',
    summary: 'Dispense e-prescriptions, verify batch expiry, and manage narcotic register logs.',
    primaryActionLabel: 'Dispense Rx',
  },
  {
    id: 'physician',
    name: 'Physician',
    category: 'clinical',
    tileGradient: 'from-teal-tint via-coral-tint/50 to-indigo-tint/50',
    hoverShadow: 'hover:shadow-teal-accent/15',
    department: 'Doctor Clinical Workbench',
    summary: 'Review consultation queues, SOAP notes, diagnostic trends, and e-prescribing.',
    primaryActionLabel: 'New Clinical Note',
  },
  {
    id: 'queue-tree',
    name: 'Queue Tree',
    category: 'clinical',
    tileGradient: 'from-indigo-tint via-emerald-tint/60 to-coral-tint/50',
    hoverShadow: 'hover:shadow-teal-accent/15',
    department: 'Smart Token & Counter Routing',
    summary: 'Orchestrate real-time consultation room tokens and diagnostic wait-time displays.',
    primaryActionLabel: 'Call Next Token',
  },
  {
    id: 'rehabilitation',
    name: 'Rehabilitation',
    category: 'clinical',
    tileGradient: 'from-emerald-tint via-coral-tint/50 to-indigo-tint/60',
    hoverShadow: 'hover:shadow-teal-accent/15',
    department: 'Physiotherapy & Rehab',
    summary: 'Schedule therapy sessions, mobility milestones, and post-op recovery programs.',
    primaryActionLabel: 'Book Session',
  },
  {
    id: 'security',
    name: 'Security',
    category: 'admin',
    tileGradient: 'from-indigo-tint via-teal-tint/60 to-emerald-tint/50',
    hoverShadow: 'hover:shadow-indigo-accent/15',
    department: 'RBAC, Roles & Audit Trail',
    summary: 'Manage staff role permissions, department access scopes, and audit log reviews.',
    primaryActionLabel: 'Update Role',
  },
  {
    id: 'sample-collection',
    name: 'Sample Collection',
    category: 'diagnostics',
    tileGradient: 'from-coral-tint via-teal-tint/60 to-emerald-tint/60',
    hoverShadow: 'hover:shadow-indigo-accent/15',
    department: 'Phlebotomy & Barcoding',
    summary: 'Generate barcode vacutainer labels, track draw times, and dispatch lab runners.',
    primaryActionLabel: 'Collect Sample',
  },
  {
    id: 'template',
    name: 'Template',
    category: 'admin',
    tileGradient: 'from-teal-tint via-coral-tint/50 to-indigo-tint/60',
    hoverShadow: 'hover:shadow-indigo-accent/15',
    department: 'Clinical Forms & Document Builder',
    summary: 'Design specialty examination forms, consent sheets, and structured print layouts.',
    primaryActionLabel: 'New Template',
  },
  {
    id: 'transfusion-medicine',
    name: 'Transfusion Medicine',
    category: 'diagnostics',
    tileGradient: 'from-coral-tint via-teal-tint/60 to-emerald-tint/50',
    hoverShadow: 'hover:shadow-indigo-accent/15',
    department: 'Blood Bank & Cross-Match',
    summary: 'Track ABO/Rh component inventory, cross-matching requests, and transfusion reactions.',
    primaryActionLabel: 'Issue Component',
  },
  {
    id: 'walletree',
    name: 'WalleTree',
    category: 'billing',
    tileGradient: 'from-indigo-tint via-emerald-tint/60 to-coral-tint/50',
    hoverShadow: 'hover:shadow-coral-accent/15',
    department: 'Patient Deposit & Digital Wallet',
    summary: 'Handle IPD advance deposits, wallet top-ups, and automated refund clearances.',
    primaryActionLabel: 'Add Deposit',
  },
];

function buildRecordsForModule(seed: RawModuleSeed): HospitalModule['records'] {
  const prefix = seed.name.slice(0, 3).toUpperCase().replace(/[^A-Z]/g, 'H');
  switch (seed.category) {
    case 'clinical':
      return [
        {
          refId: `${prefix}-4081`,
          subject: 'UHID-88412 • Aarav Sharma',
          detail: `${seed.department} — Ward 3B / Bed 12`,
          timestamp: '10:28 AM',
          status: 'Active',
          tone: 'teal',
        },
        {
          refId: `${prefix}-4082`,
          subject: 'UHID-88419 • Meera Nair',
          detail: `${seed.department} — Priority Review`,
          timestamp: '10:15 AM',
          status: 'In Progress',
          tone: 'indigo',
        },
        {
          refId: `${prefix}-4083`,
          subject: 'UHID-88390 • Rajesh Verma',
          detail: `${seed.department} — Sign-Off Complete`,
          timestamp: '09:52 AM',
          status: 'Completed',
          tone: 'emerald',
        },
      ];
    case 'diagnostics':
      return [
        {
          refId: `${prefix}-7120`,
          subject: 'LAB-90421 • Kavita Kapoor',
          detail: `${seed.department} — Stat Sample Queue`,
          timestamp: '10:31 AM',
          status: 'Processing',
          tone: 'indigo',
        },
        {
          refId: `${prefix}-7121`,
          subject: 'LAB-90418 • Vikram Malhotra',
          detail: `${seed.department} — Pathologist Review`,
          timestamp: '10:12 AM',
          status: 'Pending Auth',
          tone: 'coral',
        },
        {
          refId: `${prefix}-7122`,
          subject: 'LAB-90405 • Sunita Rao',
          detail: `${seed.department} — Report Released`,
          timestamp: '09:44 AM',
          status: 'Verified',
          tone: 'emerald',
        },
      ];
    case 'pharmacy':
      return [
        {
          refId: `${prefix}-3304`,
          subject: 'IND-5521 • Central Ward Supply',
          detail: `${seed.department} — Batch Verified`,
          timestamp: '10:24 AM',
          status: 'Ready',
          tone: 'emerald',
        },
        {
          refId: `${prefix}-3305`,
          subject: 'IND-5522 • ICU Floor 2',
          detail: `${seed.department} — Priority Requisition`,
          timestamp: '10:09 AM',
          status: 'Dispatched',
          tone: 'teal',
        },
        {
          refId: `${prefix}-3306`,
          subject: 'IND-5518 • OPD Counter 1',
          detail: `${seed.department} — Stock Audit`,
          timestamp: '09:35 AM',
          status: 'Attention',
          tone: 'coral',
        },
      ];
    case 'billing':
      return [
        {
          refId: `${prefix}-6201`,
          subject: 'INV-2026-814 • Rohan Kulkarni',
          detail: `${seed.department} — Corporate TPA Pre-Auth`,
          timestamp: '10:33 AM',
          status: 'Pending',
          tone: 'coral',
        },
        {
          refId: `${prefix}-6202`,
          subject: 'INV-2026-812 • Ananya Sen',
          detail: `${seed.department} — Digital Settlement`,
          timestamp: '10:04 AM',
          status: 'Settled',
          tone: 'emerald',
        },
        {
          refId: `${prefix}-6203`,
          subject: 'INV-2026-809 • Deepak Joshi',
          detail: `${seed.department} — Interim Audit`,
          timestamp: '09:48 AM',
          status: 'Verified',
          tone: 'indigo',
        },
      ];
    case 'admin':
      return [
        {
          refId: `${prefix}-1190`,
          subject: 'OPS-3012 • Wing A Operations',
          detail: `${seed.department} — Shift Handover Logged`,
          timestamp: '10:20 AM',
          status: 'Active',
          tone: 'indigo',
        },
        {
          refId: `${prefix}-1191`,
          subject: 'OPS-3009 • Compliance Desk',
          detail: `${seed.department} — NABH Audit Trail`,
          timestamp: '09:58 AM',
          status: 'Synced',
          tone: 'emerald',
        },
        {
          refId: `${prefix}-1192`,
          subject: 'OPS-3004 • Access Desk',
          detail: `${seed.department} — Daily Digest`,
          timestamp: '09:20 AM',
          status: 'Reviewed',
          tone: 'teal',
        },
      ];
  }
}

function buildMetricsForModule(seed: RawModuleSeed, index: number): HospitalModule['metrics'] {
  const activeCount = 12 + ((index * 7) % 34);
  const completedCount = 38 + ((index * 11) % 60);
  const tatMinutes = 4 + ((index * 3) % 18);

  return [
    { label: 'Active Queue', value: `${activeCount}` },
    { label: 'Completed Today', value: `${completedCount}` },
    { label: 'Avg Turnaround', value: `${tatMinutes}m` },
  ];
}

export const HOSPITAL_MODULES: HospitalModule[] = RAW_MODULES.map((seed, index) => ({
  ...seed,
  metrics: buildMetricsForModule(seed, index),
  queueTitle: `${seed.name} Operational Worklist`,
  records: buildRecordsForModule(seed),
}));
