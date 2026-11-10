import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  devicesSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Dashcams',
      collapsed: true,
      items: [
        {
          type: 'category',
          label: 'D9 — Driving Assistance (ADAS + DMS)',
          collapsed: true,
          items: [
            'd9/overview',
            'd9/specifications',
            'd9/installation',
            'd9/configure-app',
            'd9/make-online',
            'd9/ai-features',
            'd9/commands',
            'd9/firmware-upgrade',
            'd9/troubleshooting',
          ],
        },
        {
          type: 'category',
          label: 'D22 — 2-Channel 4G Dashcam',
          collapsed: true,
          items: [
            'd22/overview',
            'd22/specifications',
            'd22/installation',
            'd22/make-online',
            'd22/test-device',
            'd22/ai-features',
            'd22/troubleshooting',
          ],
        },
        {
          type: 'category',
          label: 'D12 — 10.1" AI Display (5 Cameras)',
          collapsed: true,
          items: [
            'd12/overview',
            'd12/specifications',
            'd12/installation',
            'd12/make-online',
            'd12/test-device',
            'd12/ai-features',
            'd12/troubleshooting',
          ],
        },
        {
          type: 'category',
          label: 'A6 — 4G Wi-Fi Dashcam',
          collapsed: true,
          items: [
            'a6/overview',
            'a6/specifications',
            'a6/installation',
            'a6/make-online',
            'a6/test-device',
            'a6/troubleshooting',
          ],
        },
        {type: 'doc', id: 's202/make-online', label: 'S202 4G camera'},
        {
          type: 'doc',
          id: 'video-settings',
          label: 'Video Settings (WD02 / S202 / D10)',
        },
      ],
    },
    {
      type: 'category',
      label: 'GPS Trackers',
      collapsed: true,
      items: [
        {type: 'doc', id: 'gt06/make-online', label: 'GT06 wired tracker'},
        {type: 'doc', id: 'gt11/make-online', label: 'GT11 GPS watch'},
        {type: 'doc', id: 'gx3/make-online', label: 'GX3 4G wired tracker'},
        {type: 'doc', id: 'h9/make-online', label: 'H9 wired tracker'},
        {type: 'doc', id: 'j10/make-online', label: 'J10 wired tracker'},
        {type: 'doc', id: 'p59/make-online', label: 'P59 battery tracker'},
        {type: 'doc', id: 'w07/make-online', label: 'W07 wireless tracker'},
        {
          type: 'category',
          label: 'H8',
          collapsed: true,
          items: ['h8/bluetooth-fuel-sensor'],
        },
      ],
    },
  ],
};

export default sidebars;
