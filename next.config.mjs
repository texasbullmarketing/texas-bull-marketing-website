/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Trailing slash so /demo/CompanyName/ keeps relative assets
  // (images/, partials/) under the demo folder — not /demo/.
  trailingSlash: true,
  // Block search engines for the whole demo tree (hub + every slug + assets).
  // New folders under public/demo/ inherit this automatically — no per-demo setup.
  async headers() {
    return [
      {
        source: '/demo',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/demo/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/card',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/card/',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/card.html',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/chat',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/chat/',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/chat/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/drive-sites.json',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive, nosnippet' },
          { key: 'Content-Type', value: 'application/json; charset=utf-8' },
        ],
      },
      {
        source: '/drive-sites.json/',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive, nosnippet' },
          { key: 'Content-Type', value: 'application/json; charset=utf-8' },
        ],
      },
    ]
  },
  // Old short slugs → full company-name URLs (shared links still work).
  async redirects() {
    return [
      {
        source: '/demo/efs',
        destination: '/demo/EnterpriseFlooringSolutions/',
        permanent: true,
      },
      {
        source: '/demo/efs/',
        destination: '/demo/EnterpriseFlooringSolutions/',
        permanent: true,
      },
      {
        source: '/demo/ench',
        destination: '/demo/LaEnchiladita/',
        permanent: true,
      },
      {
        source: '/demo/ench/',
        destination: '/demo/LaEnchiladita/',
        permanent: true,
      },
      {
        source: '/demo/wave',
        destination: '/demo/WaveFindersElectronics/',
        permanent: true,
      },
      {
        source: '/demo/wave/',
        destination: '/demo/WaveFindersElectronics/',
        permanent: true,
      },
      {
        source: '/demo/irs',
        destination: '/demo/IronRootsServices/',
        permanent: true,
      },
      {
        source: '/demo/irs/',
        destination: '/demo/IronRootsServices/',
        permanent: true,
      },
      {
        source: '/emaillist',
        destination: 'https://2.24.216.135.sslip.io/tbm-nl/',
        permanent: false,
      },
      {
        source: '/emaillist/',
        destination: 'https://2.24.216.135.sslip.io/tbm-nl/',
        permanent: false,
      },
      {
        source: '/emaillist/:path*',
        destination: 'https://2.24.216.135.sslip.io/tbm-nl/:path*',
        permanent: false,
      },
    ]
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/',
          destination: '/index.html',
        },
        {
          source: '/es',
          destination: '/es/index.html',
        },
        {
          source: '/es/',
          destination: '/es/index.html',
        },
        {
          source: '/service-techs',
          destination: '/service-techs/index.html',
        },
        {
          source: '/service-techs/',
          destination: '/service-techs/index.html',
        },
        {
          source: '/local-shops',
          destination: '/local-shops/index.html',
        },
        {
          source: '/local-shops/',
          destination: '/local-shops/index.html',
        },
        {
          source: '/es/service-techs',
          destination: '/es/index.html',
        },
        {
          source: '/es/service-techs/',
          destination: '/es/index.html',
        },
        {
          source: '/es/local-shops',
          destination: '/es/index.html',
        },
        {
          source: '/es/local-shops/',
          destination: '/es/index.html',
        },
        {
          source: '/billing',
          destination: '/billing.html',
        },
        {
          source: '/billing/',
          destination: '/billing.html',
        },
        {
          source: '/card',
          destination: '/card.html',
        },
        {
          source: '/card/',
          destination: '/card.html',
        },
        {
          source: '/chat',
          destination: '/chat/index.html',
        },
        {
          source: '/chat/',
          destination: '/chat/index.html',
        },
        {
          source: '/demo/',
          destination: '/demo/index.html',
        },
        {
          source: '/demo/:slug/',
          destination: '/demo/:slug/index.html',
        },
        {
          source: '/demo/:slug/es/',
          destination: '/demo/:slug/es/index.html',
        },
        {
          source: '/demo/v4tbm/service-techs/',
          destination: '/demo/v4tbm/service-techs/index.html',
        },
        {
          source: '/demo/v4tbm/local-shops/',
          destination: '/demo/v4tbm/local-shops/index.html',
        },
        {
          source: '/demo/v4tbm/es/service-techs/',
          destination: '/demo/v4tbm/es/service-techs/index.html',
        },
        {
          source: '/demo/v4tbm/es/local-shops/',
          destination: '/demo/v4tbm/es/local-shops/index.html',
        },
      ],
      afterFiles: [
        {
          source: '/demo/ScratchNDentSuperstore/en/inventory/:item/',
          destination: '/demo/ScratchNDentSuperstore/en/inventory/index.html',
        },
        {
          source: '/demo/ScratchNDentSuperstore/es/inventario/:item/',
          destination: '/demo/ScratchNDentSuperstore/es/inventario/index.html',
        },
      ],
    }
  },
}

export default nextConfig
