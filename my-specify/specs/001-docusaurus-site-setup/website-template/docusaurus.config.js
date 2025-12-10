// @ts-check
const {themes} = require('prism-react-renderer');
const lightTheme = themes.github;
const darkTheme = themes.dracula;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Physical AI & Humanoid Robotics',
  tagline: 'AI-Native Textbook for Simulation-First Learning',
  favicon: 'img/favicon.ico',

  url: 'https://your-username.github.io',
  baseUrl: '/physical-ai-textbook/',

  organizationName: 'your-username',
  projectName: 'physical-ai-textbook',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ur'],
    localeConfigs: {
      en: {
        label: 'English',
        direction: 'ltr',
        htmlLang: 'en-US',
      },
      ur: {
        label: 'اردو',
        direction: 'rtl',
        htmlLang: 'ur-PK',
      },
    },
  },

  presets: [
    [
      'classic',
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/your-username/physical-ai-textbook/edit/main/',
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig: ({
      image: 'img/physical-ai-social-card.png',
      
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },

      navbar: {
        title: 'Physical AI Textbook',
        logo: {
          alt: 'Physical AI Logo',
          src: 'img/logo.svg',
          srcDark: 'img/logo-dark.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Modules',
          },
          {
            type: 'localeDropdown',
            position: 'right',
          },
          {
            href: 'https://github.com/your-username/physical-ai-textbook',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Modules',
            items: [
              {label: 'Module 1: Intro to Physical AI', to: '/docs/module-01-intro-physical-ai'},
              {label: 'Module 2: ROS 2 Fundamentals', to: '/docs/module-02-ros2-fundamentals'},
              {label: 'Module 3: Simulation Learning', to: '/docs/module-03-simulation-learning'},
              {label: 'Module 4: Jetson Deployment', to: '/docs/module-04-jetson-deployment'},
            ],
          },
          {
            title: 'License',
            items: [
              {label: 'Code: MIT License', href: 'https://opensource.org/licenses/MIT'},
              {label: 'Content: CC-BY-NC 4.0', href: 'https://creativecommons.org/licenses/by-nc/4.0/'},
            ],
          },
          {
            title: 'More',
            items: [
              {label: 'GitHub', href: 'https://github.com/your-username/physical-ai-textbook'},
              {label: 'About', to: '/docs/intro'},
            ],
          },
        ],
        copyright: 'Copyright 2025 Mehwish Fatima. Built with Docusaurus.',
      },
      
      prism: {
        theme: lightTheme,
        darkTheme: darkTheme,
        additionalLanguages: ['python', 'bash', 'yaml', 'json', 'cpp'],
      },
    }),
};

module.exports = config;
