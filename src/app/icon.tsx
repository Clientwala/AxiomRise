import { ImageResponse } from 'next/og';
 
// Route segment config
export const runtime = 'edge';
 
// Image metadata
export const size = {
  width: 512,
  height: 512,
};
export const contentType = 'image/png';
 
// Image generation
export default async function Icon() {
  // Generate a strictly circular icon for Google Search and Favicon using Satori Edge
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#ffffff', // Ensures a clean background
          borderRadius: '50%',
          overflow: 'hidden',
          padding: '24px',
        }}
      >
        <img
          src={new URL('../../public/logo.png', import.meta.url).toString()}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
          }}
          alt="AxiomRise Circular Logo"
        />
      </div>
    ),
    { ...size }
  );
}
