
/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
   
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'gkcloud.ai/images',
         
        }
      ],
     
  },
  // basePath :'/gkadmin',
  basePath :'',
    reactStrictMode: false,
  };
  
  export default nextConfig;
  