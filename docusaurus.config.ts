import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'GTASA: Online',
  tagline: 'Документация для разработчиков серверов',
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  url: 'https://sawich.github.io',
  baseUrl: '/gtasa-online-docs/',
  organizationName: 'sawich',
  projectName: 'gtasa-online-docs',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'ru',
    locales: ['ru'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/sawich/gtasa-online-docs/edit/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'GTASA: Online',
      items: [
        {type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Документация'},
        {
          href: 'https://github.com/sawich/gtasa-online-docs',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      copyright:
        'GTASA: Online — неофициальный проект, не связан с Rockstar Games и Take-Two Interactive.',
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['toml', 'bash', 'ini'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
