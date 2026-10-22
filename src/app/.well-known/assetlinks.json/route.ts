import { NextResponse } from 'next/server';

export async function GET() {
  const assetlinks = [
    {
      relation: [
        'delegate_permission/common.handle_all_urls',
        'delegate_permission/common.get_login_creds',
      ],
      target: {
        namespace: 'android_app',
        package_name: 'com.battlenix.esports',
        sha256_cert_fingerprints: [
          'E0:AD:36:87:68:67:4C:DE:C1:A0:4C:C2:9B:F7:22:DE:A6:9C:30:ED:49:53:8B:73:5B:D1:97:EE:4A:02:C0:A4',
          '36:A1:89:79:7B:0F:4F:4E:B1:B5:C8:BE:7B:E8:20:A2:45:B8:FE:F5:5A:24:AF:A8:EF:A1:C8:F7:95:36:B1:C0',
          'A2:76:7A:4E:7C:62:A0:DD:8A:3B:10:3F:0B:C5:17:21:15:06:76:91:54:20:44:57:A0:64:25:A0:AF:E1:1D:FE',
        ],
      },
    },
  ];

  return NextResponse.json(assetlinks, {
    headers: {
      'Cache-Control': 'public, max-age=86400',
    },
  });
}