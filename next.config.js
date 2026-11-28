/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: '/cv',
        destination: '/Mostafa_Wahba_CV_FrontEnd.pdf',
      },
      {
        source: '/cv.pdf',
        destination: '/Mostafa_Wahba_CV_FrontEnd.pdf',
      },
      {
        source: '/resume.pdf',
        destination: '/Mostafa_Wahba_CV_FrontEnd.pdf',
      },
    ];
  },
};

module.exports = nextConfig;
