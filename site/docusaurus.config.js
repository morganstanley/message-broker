import msGhPagesConfig from '@morganstanley/docusaurus-preset-ms-gh-pages/config';

export default msGhPagesConfig({
  title: 'Message Broker',
  description:
    'a Typescript library which aims to provide asynchronous communication between typescript components',
  baseUrl: '/message-broker/',
  preset: {
    docs: {
      path: 'docs',
      routeBasePath: 'documentation',
      // Keeps the documentation URLs the Gatsby site used.
      lastVersion: 'current',
      versions: {
        current: { label: '2.0.0', path: '2.0.0' },
        '1.0.0': { label: '1.0.0', path: '1.0.0' },
      },
    },
  },
});
