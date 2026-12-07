import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docs: [
    'intro',
    {
      type: 'category',
      label: 'Сервер',
      collapsed: false,
      items: ['server/quick-start', 'server/configuration', 'server/deployment'],
    },
    {
      type: 'category',
      label: 'Скрипты',
      collapsed: false,
      items: ['scripting/overview', 'scripting/events', 'scripting/api', 'scripting/examples'],
    },
  ],
};

export default sidebars;
