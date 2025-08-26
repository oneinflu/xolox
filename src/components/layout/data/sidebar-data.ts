import {
  Activity,
  BarChart3,
  Brain,
  Braces,
  ChartNoAxesCombined,
  ChevronsUpDown,
  Columns3,
  FileText,
  FlaskConical,
  GitBranch,
  GitMerge,
  Home,
  Hourglass,
  Inbox,
  LineChart,
  Link2,
  ListChecks,
  ListPlus,
  ListTree,
  MoonStar,
  NotebookText,
  OctagonAlert,
  PieChart,
  Rows3,
  Settings2,
  ShieldAlert,
  Sliders,
  Stamp,
  Timer,
  ToggleLeft,
  Workflow,
  Command,
  GalleryVerticalEnd,
  AudioWaveform,
  Bell,
  Archive,
  ScatterChart,

  Mail,
  MessageCircle,
  MessageSquare,
  Phone,
  CalendarClock,
  Presentation,
  FileSignature,
  CreditCard,
  Landmark,
  BellDot,
  LifeBuoy,
  Share2,

  LayoutList,
  Building2,
  AlarmClock,
  ClipboardCheck,
  ChartPie,

  UserRoundCog,
  UsersRound,
  CalendarDays,
  Scale,
  KeyRound,
  CalendarCheck,
  
  GitCompare,
  Merge,
  CheckSquare,
  DatabaseZap,
 
  UploadCloud,
  DownloadCloud,
 
  Trash2,
  ScrollText,
  LockKeyhole
} from 'lucide-react'
import { type SidebarData } from '../types'
import { Curve } from 'recharts'

export const sidebarData: SidebarData = {
  user: {
    name: 'satnaing',
    email: 'satnaingdev@gmail.com',
    avatar: '/avatars/shadcn.jpg',
  },
  teams: [
    {
      name: 'XOlOX',
      logo: Command,
      plan: 'CRM',
    },
    {
      name: 'Acme Inc',
      logo: GalleryVerticalEnd,
      plan: 'Enterprise',
    },
    {
      name: 'Acme Corp.',
      logo: AudioWaveform,
      plan: 'Startup',
    },
  ],
  navGroups: [
    {
      title: 'Overview',
      items: [
        {
          title: 'Admin Home',
          url: '/admin',
          icon: Home
        },
        {
          title: 'System Status & Flags',
          url: '/admin/status',
          icon: ToggleLeft
        },
        {
          title: 'Webhook Monitor',
          url: '/admin/ops/webhooks',
          icon: Activity,
          badge: 'errors'
        },
        {
          title: 'Event Throughput',
          url: '/admin/ops/events',
          icon: BarChart3
        },
        {
          title: 'Automation Health',
          url: '/admin/ops/automations',
          icon: Workflow
        },
        {
          title: 'SLA Monitor',
          url: '/admin/ops/sla',
          icon: Timer
        },
        {
          title: 'Error Center (DLQ)',
          url: '/admin/ops/errors',
          icon: OctagonAlert,
          badge: 'dlq'
        }
      ]
    },
    {
      title: 'Lead Model',
      items: [
        {
          title: 'Lead Schema & Fields',
          url: '/admin/leads/schema',
          icon: ListTree
        },
        {
          title: 'Source Mapping Rules',
          url: '/admin/source-mapping',
          icon: GitMerge
        },
        {
          title: 'UTM/Referrer Priority',
          url: '/admin/utm-priority',
          icon: ChevronsUpDown
        },
        {
          title: 'Source Performance Report',
          url: '/admin/reports/sources',
          icon: PieChart
        }
      ]
    },
    {
      title: 'Scoring',
      items: [
        {
          title: 'Thresholds',
          url: '/admin/scoring/thresholds',
          icon: Sliders
        },
        {
          title: 'Base by Source',
          url: '/admin/scoring/base',
          icon: ScatterChart
        },
        {
          title: 'Activity Rules',
          url: '/admin/scoring/rules',
          icon: ListChecks
        },
        {
          title: 'Combo Rules',
          url: '/admin/scoring/combos',
          icon: Link2
        },
        {
          title: 'Decay & Caps',
          url: '/admin/scoring/decay',
          icon: Timer
        },
        {
          title: 'AI Scoring',
          url: '/admin/scoring/ai',
          icon: Brain
        },
        {
          title: 'AI Thresholds Panel',
          url: '/admin/scoring/ai-thresholds',
          icon: LineChart
        }
      ]
    },
    {
      title: 'Automations',
      items: [
        {
          title: 'Automations List',
          url: '/admin/automations',
          icon: ListPlus
        },
        {
          title: 'Visual Builder',
          url: '/admin/automations/builder',
          icon: Curve
        },
        {
          title: 'Automation Settings',
          url: '/admin/automations/settings',
          icon: Settings2
        },
        {
          title: 'Logs & Runs',
          url: '/admin/automations/logs',
          icon: NotebookText
        },
        {
          title: 'Conflicts & Suppression',
          url: '/admin/automations/conflicts',
          icon: ShieldAlert
        },
        {
          title: 'Notification Routing',
          url: '/admin/automations/routing',
          icon: Bell
        }
      ]
    },
    {
      title: 'Pipelines & Stages',
      items: [
        {
          title: 'Pipelines',
          url: '/admin/pipelines',
          icon: Rows3
        },
        {
          title: 'Stages & Requirements',
          url: '/admin/pipelines/stages',
          icon: Columns3
        },
        {
          title: 'Transitions/Guards',
          url: '/admin/pipelines/transitions',
          icon: GitBranch
        },
        {
          title: 'Dispositions & Loss Reasons',
          url: '/admin/pipelines/reasons',
          icon: Archive
        },
        {
          title: 'Stage SLA Policies',
          url: '/admin/pipelines/sla',
          icon: Hourglass
        },
        {
          title: 'Pipeline Report',
          url: '/admin/reports/pipeline',
          icon: ChartNoAxesCombined
        }
      ]
    },
    {
      title: 'Channels & Messaging',
      items: [
        {
          title: 'Channels & Senders',
          url: '/admin/channels',
          icon: Inbox
        },
        {
          title: 'Message Templates',
          url: '/admin/templates',
          icon: FileText
        },
        {
          title: 'Template Variables',
          url: '/admin/templates/variables',
          icon: Braces
        },
        {
          title: 'Compliance & Consent',
          url: '/admin/consent',
          icon: Stamp
        },
        {
          title: 'Quiet Hours',
          url: '/admin/channels/quiet-hours',
          icon: MoonStar
        },
        {
          title: 'Test Send / Sandbox',
          url: '/admin/channels/test',
          icon: FlaskConical
        }
      ]
    },
    {
      title: 'Integrations',
      items: [
        {
          title: 'Email Provider',
          url: '/admin/integrations/email',
          icon: Mail
        },
        {
          title: 'WhatsApp Provider',
          url: '/admin/integrations/whatsapp',
          icon: MessageCircle
        },
        {
          title: 'SMS Provider',
          url: '/admin/integrations/sms',
          icon: MessageSquare
        },
        {
          title: 'Telephony',
          url: '/admin/integrations/telephony',
          icon: Phone
        },
        {
          title: 'Calendar',
          url: '/admin/integrations/calendar',
          icon: CalendarClock
        },
        {
          title: 'Webinar',
          url: '/admin/integrations/webinar',
          icon: Presentation
        },
        {
          title: 'Documents / e-Sign',
          url: '/admin/integrations/documents',
          icon: FileSignature
        },
        {
          title: 'Payment Gateways',
          url: '/admin/integrations/payments',
          icon: CreditCard
        },
        {
          title: 'Lenders',
          url: '/admin/integrations/lenders',
          icon: Landmark
        },
        {
          title: 'KYC Providers',
          url: '/admin/integrations/kyc',
          icon: ShieldAlert
        },
        {
          title: 'Push',
          url: '/admin/integrations/push',
          icon: BellDot
        },
        {
          title: 'Support',
          url: '/admin/integrations/support',
          icon: LifeBuoy
        },
        {
          title: 'Referrals/Affiliates',
          url: '/admin/integrations/referrals',
          icon: Share2
        }
      ]
    },
    {
      title: 'Payments & Collections',
      items: [
        {
          title: 'Payment Plan Templates',
          url: '/admin/payments/plans',
          icon: LayoutList
        },
        {
          title: 'Payment Providers',
          url: '/admin/payments/providers',
          icon: Building2
        },
        {
          title: 'Dunning Policy',
          url: '/admin/payments/dunning',
          icon: AlarmClock
        },
        {
          title: 'Collections Settings',
          url: '/admin/payments/collections',
          icon: ClipboardCheck
        },
        {
          title: 'Payments Report',
          url: '/admin/reports/payments',
          icon: ChartPie
        }
      ]
    },
    {
      title: 'Teams & Users',
      items: [
        {
          title: 'Users',
          url: '/admin/users',
          icon: UserRoundCog
        },
        {
          title: 'Teams & Pools',
          url: '/admin/teams',
          icon: UsersRound
        },
        {
          title: 'Working Hours & Holidays',
          url: '/admin/org/hours',
          icon: CalendarDays
        },
        {
          title: 'Capacity & Weights',
          url: '/admin/teams/capacity',
          icon: Scale
        },
        {
          title: 'Roles & Permissions',
          url: '/admin/roles',
          icon: KeyRound
        },
        {
          title: 'Availability Calendar',
          url: '/admin/users/availability',
          icon: CalendarCheck
        }
      ]
    },
    {
      title: 'Data Quality',
      items: [
        {
          title: 'Dedup Rules',
          url: '/admin/data/dedup',
          icon: GitCompare
        },
        {
          title: 'Merge Center',
          url: '/admin/data/merge',
          icon: Merge
        },
        {
          title: 'Validation Rules',
          url: '/admin/data/validation',
          icon: CheckSquare
        },
        {
          title: 'Enrichment Settings',
          url: '/admin/data/enrichment',
          icon: DatabaseZap
        }
      ]
    },
    {
      title: 'Data I/O',
      items: [
        {
          title: 'Bulk Import',
          url: '/admin/data/import',
          icon: UploadCloud
        },
        {
          title: 'Export Center',
          url: '/admin/data/export',
          icon: DownloadCloud
        }
      ]
    },
    {
      title: 'Consent & Privacy',
      items: [
        {
          title: 'Consent Policy',
          url: '/admin/privacy/consent',
          icon: ShieldAlert
        },
        {
          title: 'Data Retention',
          url: '/admin/privacy/retention',
          icon: Trash2
        },
        {
          title: 'Audit Logs',
          url: '/admin/privacy/audit',
          icon: ScrollText
        },
        {
          title: 'Field Permissions',
          url: '/admin/privacy/field-perms',
          icon: LockKeyhole
        }
      ]
    }
  ]
}
