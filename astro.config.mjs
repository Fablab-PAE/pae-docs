// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import diagrams from './src/diagrams/diagrams.mjs';
import images from './src/image-tools/images.mjs';
import pageEdit from './src/page-edit/page-edit.mjs';

// https://astro.build/config
export default defineConfig({
    site: 'https://fablab-pae.github.io',
    base: '/pae-docs',
    integrations: [
      diagrams(), // ```mermaid blocks drawn by pele (src/diagrams/); before starlight
      images(), // pictures: a few widths each; a too-big original stops the build (npm run images fixes it)
      pageEdit(), // page text editable in the browser (Edit button, only when the docs server allows it: kit docs edit on)
      starlight({
        title: '',
        // Kit docs features (kit docs upgrade): the docs version next to the title, a full-screen
        // viewer (click a diagram or a picture to zoom and move it; copy or save a diagram as SVG),
        // page actions next to the page title (copy as Markdown, print), an Export button (the whole
        // docs as one Markdown file), the "On this page" style and a light / dark button
        components: {
          SocialIcons: './src/components/SocialIcons.astro',
          TableOfContents: './src/components/TableOfContents.astro',
          SiteTitle: './src/components/SiteTitle.astro',
          MarkdownContent: './src/components/MarkdownContent.astro',
          // Footer of every page: adds the "Crédits photos" link (the page is not in the menu)
          Footer: './src/components/Footer.astro',
          // Title of every page: adds the "Imprimer" button on the right of the guides' titles
          PageTitle: './src/components/PageTitle.astro',
          // Light / dark: one icon button (like shopify.dev) instead of the drop-down
          ThemeSelect: './src/components/ThemeSelect.astro',
        },
        // Site styles (external-link icon in the menu)
        customCss: ['./src/styles/custom.css'],
        logo: {
            // src: './src/assets/logo_robotic_light.svg',
            light: './src/assets/logo_robotic_light.svg',
            dark: './src/assets/logo_robotic_dark.svg',
          },
        // social: {
        //   github: 'https://github.com/withastro/starlight',
        // },
        defaultLocale: 'fr',
        locales: {
          'fr': {
            label: 'Français',
            lang: 'fr',
          },
          'en': {
            label: 'English',
          },
        },
        head: [
            {
              tag: 'script',
              attrs: {
                src: '/pae-docs/redirect.js',
              },
            },
            {
              // Side menu groups always open (no folding)
              tag: 'script',
              attrs: {
                src: '/pae-docs/sidebar-open.js',
              },
            },
            {
              // Print buttons of the guides (whole guide, or only its safety sheet)
              tag: 'script',
              attrs: {
                src: '/pae-docs/print.js',
              },
            },
        ],
        sidebar: [
          {
            label: 'Guides',
            translations: {
              'fr': 'Guides',
              'en': 'Guides',
            },
            items: [
              {
                label: '3D Printing Guide',
                translations: {
                  'fr': 'Impression 3D',
                  'en': '3D Printing',
                },
                link: '/guides/impression-3d/',
              },
              {
                label: 'Laser Engraving Guide',
                translations: {
                  'fr': 'Gravure Laser',
                  'en': 'Laser Engraver',
                },
                link: '/guides/gravure-laser/',
              },
              {
                label: 'Vinyl Cutter Guide',
                translations: {
                  'fr': 'Découpe Vinyle',
                  'en': 'Vinyl Cutter',
                },
                link: '/guides/decoupe-vinyle/',
              },
              {
                label: 'CNC Machine Guide',
                translations: {
                  'fr': 'Machine CNC',
                  'en': 'CNC Machine',
                },
                link: '/guides/cnc-machine/',
              },
              {
                label: 'Soldering Guide',
                translations: {
                  'fr': 'Soudure électronique',
                  'en': 'Soldering',
                },
                link: '/guides/soudure-electronique/',
              },
            //   {
            //     label: 'Example Guide',
            //     translations: {
            //       'fr': 'Guide Demo',
            //       'en': 'Demo Guide',
            //     },
            //     link: '/guides/example/',
            //   },
            ],
          },
        //   {
        //     label: 'Additional documents',
        //     translations: {
        //       'en': 'Additional documents',
        //       'fr': 'Documents additionnels',
        //     },
        //     autogenerate: { directory: 'reference' },
        //   },
          {
            label: 'Resources',
            translations: {
              'fr': 'Ressources',
              'en': 'Resources',
            },
            items: [
              {
                label: 'Software and resources',
                translations: {
                  'fr': 'Logiciels et ressources',
                  'en': 'Software and resources',
                },
                link: '/ressources/logiciels/',
              },
            ],
          },
          {
            label: 'Our projects',
            translations: {
              'fr': 'Nos projets',
              'en': 'Our projects',
            },
            items: [
              {
                label: 'MILA, robot assistant',
                translations: {
                  'fr': 'MILA, robot assistant',
                  'en': 'MILA, robot assistant',
                },
                link: '/projets/mila/',
              },
            ],
          },
          {
            // The FabLab's shop (outside site, opens in a new tab)
            label: 'Shop',
            translations: {
              'fr': 'Lien vers notre boutique',
              'en': 'Link to our shop',
            },
            link: 'https://online.forms.app/boutique-chouette-et-cie/formulaire-de-commerce?formsRef=qrcode',
            attrs: { target: '_blank', rel: 'noopener noreferrer' },
          },
        ],
      }),
    ],
    // Pictures: each one is built in a few widths (srcset), never wider than its original,
    // so every screen downloads the size it needs (WebP, lazy loading: Astro's defaults).
    // Originals follow the rules of scripts/images.mjs (`npm run images` fixes them).
    image: {
        layout: 'constrained',
        breakpoints: [400, 800, 1200, 1600, 2000],
    },
    devToolbar: {
        enabled: false,
    },
});