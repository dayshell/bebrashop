import { DocsLayout, type DocsLayoutProps } from 'fumadocs-ui/layouts/docs';
import type { ReactNode } from 'react';
import { baseOptions, linkItems } from '@/app/layout.config';
import { source } from '@/lib/source';

// Создаем кастомную структуру навигации
const customTree = {
  name: 'Docs',
  children: [
    // Существующие страницы
    { 
      type: 'page', 
      name: 'BEBRA', 
      url: '/docs',
      icon: <img src="/bebra.png" alt="Bebra" className="w-4 h-4" />
    },
    { 
      type: 'page', 
      name: 'Refund Policy', 
      url: '/docs/refund',
      icon: '📖'
    },
    { 
      type: 'page', 
      name: 'API', 
      url: '/docs/api',
      icon: '🔌'
    },
    
    // ⭐ КАТЕГОРИЯ EXCHANGES КАК SEPARATOR
    { 
      type: 'separator', 
      name: 'Exchanges',
      icon: ''
    },
    
    // ⭐ ВЫДВИЖНОЕ МЕНЮ YUKITALE
    {
      type: 'folder',
      name: 'Yukitale',
      icon: <img src="/yukitale.png" alt="Bebra" className="w-4 h-4" />,
      index: { 
        type: 'page', 
        name: 'Yukitale',
        url: '/docs/Exchanges/Yukitale',
        icon: '⭐'
      },
      children: [
        { 
          type: 'page', 
          name: 'Yukitale 1', 
          url: '/docs/Exchanges/Yukitale/yukitale-1',
          icon: <img src="/yukitale1.png" alt="Bebra" className="w-4 h-4" />,
        },
        { 
          type: 'page', 
          name: 'Yukitale 2', 
          url: '/docs/Exchanges/Yukitale/yukitale-2',
          icon: <img src="/yukitale2.png" alt="Bebra" className="w-4 h-4" />,
        },
        { 
          type: 'page', 
          name: 'Yellow', 
          url: '/docs/Exchanges/Yukitale/yellow',
          icon: <img src="/yukitale3.png" alt="Bebra" className="w-4 h-4" />,
        },
      ]
    },
    
    // Другие страницы под категорией Exchanges
    { 
      type: 'page', 
      name: 'Bitrealm', 
      url: '/docs/Exchanges/Bitrealm',
      icon: '🔘'
    },
       { 
      type: 'page', 
      name: 'Codono', 
      url: '/docs/Exchanges/Bitrealm2',
      icon: '🔘'
    },
       { 
      type: 'page', 
      name: 'Bizzan', 
      url: '/docs/Exchanges/Bitrealm3',
      icon: '🔘'
    },
       { 
      type: 'page', 
      name: 'BTC-Alpha', 
      url: '/docs/Exchanges/Bitrealm4',
      icon: '🔘'
    },
  ]
};

const docsOptions: DocsLayoutProps = {
  ...baseOptions,
  tree: customTree, // ⭐ ИСПОЛЬЗУЕМ КАСТОМНУЮ СТРУКТУРУ
  links: [linkItems[linkItems.length - 1]],
  sidebar: {
    tabs: false
  }
};

export default function Layout({ children }: { children: ReactNode }) {
  return <DocsLayout {...docsOptions}>{children}</DocsLayout>;
}