import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docs: [
    'intro',
    {
      type: 'category',
      label: 'Начало работы',
      collapsed: false,
      items: ['start/install', 'start/first-run', 'start/first-script'],
    },
    {
      type: 'category',
      label: 'Сервер',
      collapsed: false,
      items: ['server/running', 'server/configuration', 'server/hosting'],
    },
    {
      type: 'category',
      label: 'Скриптовый SDK',
      collapsed: false,
      items: [
        'sdk/overview',
        'sdk/language',
        'sdk/events',
        'sdk/api',
        'sdk/examples',
        'sdk/editor',
        'sdk/troubleshooting',
      ],
    },
  ],
};

export default sidebars;
