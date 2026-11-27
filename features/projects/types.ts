import type { StaticImageData } from 'next/image';
import type { Locale } from '@/lib/preferences';

import seev from '../../public/project/seev.webp';
import railflow from '../../public/project/railflow.webp';
import syncflow from '../../public/project/syncflow.webp';
import arlab from '../../public/project/arlab.webp';
import kivo from '../../public/project/kivo.webp';
import kivoDetail from '../../public/project/kivo-detail.webp';
import kivoSearch from '../../public/project/kivo-search.webp';
import kivoBookmarks from '../../public/project/kivo-bookmarks.webp';
import kivoSettings from '../../public/project/kivo-settings.webp';

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectScreenshot {
  src: string | StaticImageData;
  label: string;
}

export type ProjectCardType = 'detail' | 'link';

export interface ProjectItem {
  id: '01' | '02' | '03' | '04' | '05';
  cardType: ProjectCardType;
  title: string;
  category?: string;
  meta?: string;
  role?: string;
  description: string;
  features: ProjectFeature[];
  techStack: string[];
  demoUrl?: string;
  githubUrl?: string;
  figmaUrl?: string;
  image: string | StaticImageData;
  screenshots?: ProjectScreenshot[];
  featured?: boolean;
}

export const ALL_PROJECTS_DATA: ProjectItem[] = [
  {
    id: '05',
    cardType: 'detail',
    title: 'kivo.',
    category: 'Personal Workspace App',
    meta: '2026',
    role: 'Designer & Full-Stack Developer',
    description:
      'A self-hosted, single-owner personal workspace with Kanban boards, SSRF-hardened bookmark previews, timezone-aware reminders, and encrypted provider integrations.',
    features: [
      {
        title: 'Kanban Boards & Task Checklists',
        description:
          'Drag-and-drop task ordering across columns with priorities, due dates, checklists, task archiving, and Cloudflare R2 cover image uploads.',
      },
      {
        title: 'Bookmarks & SSRF-Safe Previews',
        description:
          'Organizes saved links with collections and tags while extracting metadata safely via private-IP filtering and optional Firecrawl fallback.',
      },
      {
        title: 'Timezone-Aware Reminders',
        description:
          'Schedules task and standalone reminders in IANA timezones with DST support, delivered through BullMQ queues and Resend email.',
      },
      {
        title: 'Quick Search & Provider Settings',
        description:
          'Global Ctrl+K search across tasks and bookmarks, with AES-256-GCM encrypted per-account credentials for Resend, Cloudflare R2, and Firecrawl.',
      },
    ],
    techStack: ['Vue 3', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'Redis', 'BullMQ', 'Tailwind CSS'],
    demoUrl: 'https://kivo.duongle.dev',
    githubUrl: 'https://github.com/ldngduong/kivo',
    image: kivo,
    screenshots: [
      { src: kivo, label: 'Kanban Tasks Board' },
      { src: kivoDetail, label: 'Task Detail & Checklist' },
      { src: kivoSearch, label: 'Ctrl+K Quick Search' },
      { src: kivoBookmarks, label: 'Bookmarks & Collections' },
      { src: kivoSettings, label: 'Provider Settings' },
    ],
    featured: true,
  },
  {
    id: '01',
    cardType: 'detail',
    title: 'Railflow',
    category: 'Full-Stack Web Platform',
    meta: '2025',
    role: 'Designer & Full-Stack Developer',
    description:
      'An online train ticketing platform featuring real-time seat reservation via Socket.IO, instant seat locking with Redis, GeoJSON route mapping with MapLibre GL, and VNPay integration.',
    features: [
      {
        title: 'Real-Time Seat Locking',
        description:
          'Prevents double-booking by temporarily reserving seats via Socket.IO and Redis TTL while passengers complete checkout.',
      },
      {
        title: 'Interactive Route Map',
        description:
          'Visualizes railway networks, station distances, and intermediate stops on an interactive map using MapLibre GL and GeoJSON.',
      },
      {
        title: 'Dynamic Fare & Discounts',
        description:
          'Calculates ticket pricing based on coach classes (Hard Seat, Soft Berth, VIP) and passenger discounts (Students, Seniors, Children).',
      },
      {
        title: 'Online Payment & QR Tickets',
        description:
          'Processes transactions through VNPay with instant verification and generates QR-coded electronic tickets for boarding.',
      },
      {
        title: 'AI Travel Assistant',
        description:
          'Uses Google Gemini via AI SDK to help travelers query schedules, look up routes, and answer fare questions.',
      },
    ],
    techStack: ['Next.js', 'NestJS', 'PostgreSQL', 'Redis', 'Socket.IO', 'MapLibre GL'],
    demoUrl: 'https://railflow.duongle.dev',
    image: railflow,
    featured: true,
  },
  {
    id: '02',
    cardType: 'detail',
    title: 'Seev',
    category: 'AI Career Intelligence',
    meta: '2026',
    role: 'Designer & Full-Stack Developer',
    description:
      'An AI-powered career platform for IT candidates to audit CVs, evaluate fit against external job descriptions or links, and practice technical interviews.',
    features: [
      {
        title: 'Layout-Aware PDF & CV Audit',
        description:
          'Extracts structured CV text via pdfjs-dist and runs batched DeepSeek analysis with Zod schema validation and auto-repair retries.',
      },
      {
        title: 'External JD & Link Research',
        description:
          'Evaluates CV compatibility against pasted job descriptions or external job links scraped via Firecrawl with SSRF protection over BullMQ queues.',
      },
      {
        title: 'AI Mock Interview',
        description:
          'Runs multi-turn technical interviews with speech-to-text support via Groq, timeout reconciliation, and structured evaluation reports.',
      },
      {
        title: 'Real-Time Progress & Credit Ledger',
        description:
          'Streams worker progress via cookie-authenticated Socket.IO rooms, manages transactional reserve/refund credits in PostgreSQL, and stores CVs on Cloudflare R2.',
      },
    ],
    techStack: ['React', 'TypeScript', 'NestJS', 'TypeORM', 'PostgreSQL', 'Redis', 'BullMQ', 'DeepSeek'],
    demoUrl: 'https://seev.duongle.dev',
    image: seev,
    featured: true,
  },
  {
    id: '03',
    cardType: 'link',
    title: 'SyncFlow',
    category: 'SaaS Landing Page',
    meta: '2026',
    role: 'UI/UX Designer & Front-End Developer',
    description:
      'A responsive SaaS landing page for an AI workflow and collaboration concept, designed in Figma and built with React.',
    features: [],
    techStack: ['Figma', 'React', 'Vite', 'shadcn/ui'],
    demoUrl: 'https://syncflow.duongle.dev',
    figmaUrl: 'https://www.figma.com/design/9IklZ21HmUDD1eikzg3MNk/SyncFlow?node-id=61-64&t=hp7Y4gbQQ0JUFxeB-1',
    image: syncflow,
    featured: true,
  },
  {
    id: '04',
    cardType: 'link',
    title: 'ArLab',
    category: 'Product Landing Page',
    meta: '2026',
    role: 'UI/UX Designer & Front-End Developer',
    description:
      'A storefront concept for the TRIMUI Brick Pro handheld, with a gameplay preview, a color and storage configurator, and a demo checkout.',
    features: [],
    techStack: ['Figma', 'React', 'Vite', 'shadcn/ui'],
    demoUrl: 'https://arlab.duongle.dev',
    image: arlab,
    featured: true,
  },
];

type ProjectCopy = Required<Pick<ProjectItem, 'role' | 'category' | 'description' | 'features'>> & {
  screenshotLabels?: string[];
};

const vi: Record<ProjectItem['id'], ProjectCopy> = {
  '05': {
    category: 'Không gian làm việc cá nhân',
    role: 'Thiết kế và phát triển full-stack',
    description:
      'Ứng dụng workspace cá nhân tự host cho một chủ sở hữu với bảng Kanban, bookmark chống SSRF, nhắc nhở theo múi giờ và cấu hình nhà cung cấp mã hóa đầu cuối.',
    features: [
      {
        title: 'Bảng Kanban & Checklist công việc',
        description:
          'Kéo thả sắp xếp thứ tự giữa các cột theo lô, mức độ ưu tiên, hạn hoàn thành, lưu trữ task và tải ảnh bìa lên Cloudflare R2.',
      },
      {
        title: 'Lưu trữ Bookmark & xem trước chống SSRF',
        description:
          'Phân loại liên kết bằng bộ sưu tập và thẻ tag, trích xuất metadata an toàn với bộ lọc IP nội bộ và tùy chọn Firecrawl.',
      },
      {
        title: 'Nhắc nhở theo múi giờ địa phương',
        description:
          'Đặt lịch nhắc theo múi giờ IANA có xử lý DST, gửi qua hàng đợi BullMQ và email Resend tách biệt giữa nhắc tự động và thủ công.',
      },
      {
        title: 'Tìm kiếm nhanh & cài đặt nhà cung cấp',
        description:
          'Tìm kiếm toàn cục Ctrl+K cho công việc và bookmark, lưu khóa Resend, Cloudflare R2 và Firecrawl bằng mã hóa AES-256-GCM.',
      },
    ],
    screenshotLabels: [
      'Bảng công việc Kanban',
      'Chi tiết công việc & Checklist',
      'Tìm kiếm nhanh Ctrl+K',
      'Quản lý Bookmark & Bộ sưu tập',
      'Cài đặt nhà cung cấp',
    ],
  },
  '01': {
    category: 'Nền tảng web full-stack',
    role: 'Thiết kế và phát triển full-stack',
    description: 'Nền tảng đặt vé tàu trực tuyến. Hỗ trợ giữ chỗ theo thời gian thực bằng Socket.IO và Redis, hiển thị tuyến đường với MapLibre GL và GeoJSON, và thanh toán qua VNPay.',
    features: [
      { title: 'Giữ chỗ theo thời gian thực', description: 'Dùng Socket.IO và Redis TTL để giữ chỗ tạm thời trong lúc khách thanh toán, tránh đặt trùng vé.' },
      { title: 'Bản đồ tuyến đường tương tác', description: 'Hiển thị mạng lưới đường sắt, khoảng cách giữa các ga và điểm dừng bằng MapLibre GL và GeoJSON.' },
      { title: 'Giá vé và ưu đãi', description: 'Tính giá theo hạng ghế hoặc giường nằm và áp dụng ưu đãi theo nhóm hành khách.' },
      { title: 'Thanh toán trực tuyến và vé QR', description: 'Xác minh giao dịch VNPay và tạo vé điện tử có mã QR để lên tàu.' },
      { title: 'Trợ lý AI tra cứu vé tàu', description: 'Dùng Google Gemini qua AI SDK để tra cứu lịch tàu, tuyến đường và giá vé.' },
    ],
  },
  '02': {
    category: 'Công cụ AI hỗ trợ tìm việc',
    role: 'Thiết kế và phát triển full-stack',
    description: 'Nền tảng AI cho ứng viên ngành IT, hỗ trợ phân tích CV, đánh giá mức độ phù hợp với JD hoặc liên kết tuyển dụng và luyện phỏng vấn kỹ thuật.',
    features: [
      { title: 'Phân tích PDF & đánh giá CV', description: 'Trích xuất văn bản giữ bố cục bằng pdfjs-dist và chấm điểm theo batch với DeepSeek, kiểm tra và tự sửa JSON qua Zod.' },
      { title: 'Đánh giá độ hợp với JD & liên kết ngoài', description: 'Đối chiếu CV với JD nhập tay hoặc liên kết tuyển dụng thu thập qua Firecrawl (có chặn SSRF), xử lý bất đồng bộ bằng hàng đợi BullMQ.' },
      { title: 'Phỏng vấn thử với AI', description: 'Mô phỏng phỏng vấn nhiều lượt có hỗ trợ giọng nói qua Groq, tự dọn phiên quá hạn và xuất báo cáo đánh giá chi tiết.' },
      { title: 'Tiến độ thời gian thực & ví credit', description: 'Đẩy tiến độ xử lý qua Socket.IO theo phòng riêng, quản lý trừ/hoàn credit theo transaction trong PostgreSQL và lưu tệp trên Cloudflare R2.' },
    ],
  },
  '03': {
    category: 'Landing page cho SaaS',
    role: 'Thiết kế UI/UX và phát triển frontend',
    description: 'Landing page responsive cho ý tưởng sản phẩm SaaS hỗ trợ cộng tác và quản lý quy trình làm việc bằng AI. Thiết kế trên Figma và phát triển với React.',
    features: [],
  },
  '04': {
    category: 'Landing page sản phẩm',
    role: 'Thiết kế UI/UX và phát triển frontend',
    description: 'Bản mẫu cửa hàng cho máy chơi game cầm tay TRIMUI Brick Pro, có phần xem trước gameplay, chọn màu và dung lượng lưu trữ, cùng luồng thanh toán demo.',
    features: [],
  },
};

export function getProjects(locale: Locale): ProjectItem[] {
  if (locale === 'en') {
    return ALL_PROJECTS_DATA;
  }
  return ALL_PROJECTS_DATA.map((project) => {
    const localized = vi[project.id];
    const screenshots =
      project.screenshots && localized.screenshotLabels
        ? project.screenshots.map((shot, idx) => ({
            ...shot,
            label: localized.screenshotLabels?.[idx] ?? shot.label,
          }))
        : project.screenshots;

    return {
      ...project,
      category: localized.category,
      role: localized.role,
      description: localized.description,
      features: localized.features,
      screenshots,
    };
  });
}
