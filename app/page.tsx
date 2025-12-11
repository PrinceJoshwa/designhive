// // // import Link from "next/link";
// // // import { FaWhatsapp, FaGlobe } from "react-icons/fa"; // You may need to install react-icons: npm install react-icons

// // // export default function Home() {
// // //   return (
// // //     <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
      
// // //       {/* Background Decorative Elements (Subtle Hives) */}
// // //       <div className="absolute top-[-10%] right-[-5%] w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl animate-pulse"></div>
// // //       <div className="absolute bottom-[-10%] left-[-5%] w-80 h-80 bg-orange-400/10 rounded-full blur-3xl animate-pulse delay-700"></div>

// // //       {/* Main Card Container */}
// // //       <div className="z-10 bg-white/80 backdrop-blur-md p-10 rounded-3xl shadow-2xl border border-white/50 max-w-md w-full text-center transform transition-all hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] duration-500">
        
// // //         {/* Logo / Brand Area */}
// // //         <div className="mb-8">
// // //           <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-2">
// // //             Design<span className="text-yellow-500">hive</span>
// // //           </h1>
// // //           <p className="text-gray-500 font-medium">
// // //             Sunrise Designhive Interiors
// // //           </p>
// // //         </div>

// // //         {/* Buttons Section */}
// // //         <div className="flex flex-col gap-5">
          
// // //           {/* Button 1: Website Redirect */}
// // //           <Link 
// // //             href="https://www.designhive.in/" 
// // //             target="_blank"
// // //             className="group relative w-full flex items-center justify-center gap-3 px-6 py-4 bg-gray-900 text-white rounded-xl font-bold text-lg shadow-lg overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:bg-gray-800 active:scale-95"
// // //           >
// // //             <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
// // //             <FaGlobe className="text-xl group-hover:rotate-12 transition-transform duration-300" />
// // //             <span>Visit Website</span>
// // //           </Link>

// // //           {/* Button 2: WhatsApp */}
// // //           {/* REPLACE '919999999999' with the actual Designhive WhatsApp number */}
// // //           <Link 
// // //             href="https://wa.me/919999999999?text=Hi%20Designhive,%20I%20would%20like%20to%20know%20more%20about%20your%20services." 
// // //             target="_blank"
// // //             className="group relative w-full flex items-center justify-center gap-3 px-6 py-4 bg-[#25D366] text-white rounded-xl font-bold text-lg shadow-lg shadow-green-500/20 overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:bg-[#20bd5a] active:scale-95"
// // //           >
// // //              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
// // //             <FaWhatsapp className="text-2xl group-hover:scale-110 transition-transform duration-300" />
// // //             <span>Chat on WhatsApp</span>
// // //           </Link>

// // //         </div>

// // //         {/* Footer Text */}
// // //         <div className="mt-8 pt-6 border-t border-gray-100">
// // //           <p className="text-xs text-gray-400 uppercase tracking-widest">
// // //             Crafting Dream Spaces
// // //           </p>
// // //         </div>

// // //       </div>
// // //     </main>
// // //   );
// // // }

// // import Link from "next/link";
// // import QRCode from "react-qr-code";
// // import { FaWhatsapp } from "react-icons/fa";

// // export default function Home() {
// //   // The link the QR code will open
// //   const websiteLink = "https://www.designhive.in/";

// //   return (
// //     <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden p-4">
      
// //       {/* Background Decorative Elements */}
// //       <div className="absolute top-[-10%] right-[-5%] w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl animate-pulse"></div>
// //       <div className="absolute bottom-[-10%] left-[-5%] w-80 h-80 bg-orange-400/10 rounded-full blur-3xl animate-pulse delay-700"></div>

// //       {/* Main Card Container */}
// //       <div className="z-10 bg-white/80 backdrop-blur-md p-8 md:p-10 rounded-3xl shadow-2xl border border-white/50 max-w-sm w-full text-center transform transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
        
// //         {/* Logo / Brand Area */}
// //         <div className="mb-6">
// //           <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 mb-1">
// //             Design<span className="text-yellow-500">hive</span>
// //           </h1>
// //           <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">
// //             Sunrise Designhive Interiors
// //           </p>
// //         </div>

// //         {/* QR Code Section */}
// //         <div className="flex flex-col items-center justify-center mb-8 group">
// //           <div className="bg-white p-4 rounded-2xl shadow-inner border border-gray-100 transition-transform duration-300 group-hover:scale-105">
// //             <div style={{ height: "auto", margin: "0 auto", maxWidth: 160, width: "100%" }}>
// //               <QRCode
// //                 size={256}
// //                 style={{ height: "auto", maxWidth: "100%", width: "100%" }}
// //                 value={websiteLink}
// //                 viewBox={`0 0 256 256`}
// //                 bgColor="#FFFFFF"
// //                 fgColor="#000000"
// //               />
// //             </div>
// //           </div>
// //           <p className="mt-3 text-sm text-gray-400 font-medium animate-pulse">
// //             Scan to visit Website
// //           </p>
// //         </div>

// //         {/* WhatsApp Button */}
// //         {/* REPLACE '919999999999' with the actual number */}
// //         <Link 
// //           href="https://wa.me/919999999999?text=Hi%20Designhive,%20I%20would%20like%20to%20know%20more%20about%20your%20services." 
// //           target="_blank"
// //           className="group relative w-full flex items-center justify-center gap-3 px-6 py-4 bg-[#25D366] text-white rounded-xl font-bold text-lg shadow-lg shadow-green-500/20 overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:bg-[#20bd5a] active:scale-95"
// //         >
// //            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
// //           <FaWhatsapp className="text-2xl group-hover:scale-110 transition-transform duration-300" />
// //           <span>Chat on WhatsApp</span>
// //         </Link>

// //         {/* Footer Text */}
// //         <div className="mt-8 pt-6 border-t border-gray-100">
// //           <p className="text-[10px] text-gray-400 uppercase tracking-widest">
// //             Crafting Dream Spaces
// //           </p>
// //         </div>

// //       </div>
// //     </main>
// //   );
// // }

// import Link from "next/link";
// import Image from "next/image"; // Import Next.js Image component
// import QRCode from "react-qr-code";
// import { FaWhatsapp } from "react-icons/fa";

// export default function Home() {
//   // CONFIGURATION
//   const websiteLink = "https://www.designhive.in/";
//   const whatsappNumber = "919999999999"; // Replace with real number
//   const logoPath = "/Sunrise1-removebg-preview.png"; // Ensure this file is in your 'public' folder

//   return (
//     <main className="min-h-screen flex items-center justify-center bg-gray-50 relative overflow-hidden p-4">
      
//       {/* --- BACKGROUND BLOBS (The Sunrise Glow) --- */}
//       <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-yellow-400/20 rounded-full blur-[100px] animate-pulse"></div>
//       <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-orange-400/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>

//       {/* --- LOGO (Top Left Corner) --- */}
//       <div className="absolute top-6 left-6 z-20 w-32 md:w-48">
//         <Image 
//           src={logoPath} 
//           alt="Sunrise Designhive Logo" 
//           width={200} 
//           height={80} 
//           className="object-contain"
//           priority
//         />
//       </div>

//       {/* --- MAIN CARD --- */}
//       <div className="z-10 bg-white/60 backdrop-blur-xl border border-white/60 shadow-2xl rounded-3xl p-8 md:p-12 max-w-4xl w-full flex flex-col md:flex-row items-center justify-between gap-10 md:gap-20 transition-all duration-500 hover:shadow-[0_20px_60px_rgba(234,179,8,0.2)]">
        
//         {/* LEFT SIDE: TEXT CONTENT */}
//         <div className="flex-1 text-center md:text-left space-y-4">
//           <div className="space-y-1">
//             <h2 className="text-xl md:text-2xl font-medium text-gray-500 tracking-wide">
//               Welcome to
//             </h2>
//             <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
//               Sunrise <br />
//               {/* <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-600"> */}
//               <span className="text-transparent bg-clip-text bg-[#a03232]">
//                 Designhive
//               </span>
//             </h1>
//             <p className="text-gray-400 font-bold uppercase tracking-widest text-sm pt-2">
//               Interior | Construction
//             </p>
//           </div>
          
//           <div className="hidden md:block h-1 w-20 bg-yellow-400 rounded-full mt-6"></div>
//         </div>

//         {/* RIGHT SIDE: QR & ACTIONS */}
//         <div className="flex flex-col items-center gap-6">
          
//           {/* QR Code Card */}
//           <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100 transform transition-transform hover:scale-105 duration-300">
//             <div className="bg-white" style={{ height: "auto", margin: "0 auto", maxWidth: 180, width: "100%" }}>
//               <QRCode
//                 size={256}
//                 style={{ height: "auto", maxWidth: "100%", width: "100%" }}
//                 value={websiteLink}
//                 viewBox={`0 0 256 256`}
//                 fgColor="#1a1a1a" // Dark grey instead of pure black for softer look
//               />
//             </div>
//             <p className="text-center text-xs text-gray-400 mt-3 font-medium">
//               Scan to Visit Website
//             </p>
//           </div>

//           {/* WhatsApp Button */}
//           <Link 
//             href={`https://wa.me/${whatsappNumber}?text=Hi%20Designhive,%20I%20would%20like%20to%20know%20more.`}
//             target="_blank"
//             className="group flex items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-green-500/20 transition-all hover:-translate-y-1"
//           >
//             <FaWhatsapp className="text-xl group-hover:rotate-12 transition-transform" />
//             <span>Chat on WhatsApp</span>
//           </Link>

//         </div>

//       </div>
//     </main>
//   );
// }

// import Link from "next/link";
// import Image from "next/image";
// import { FaWhatsapp, FaGlobe } from "react-icons/fa"; // Added FaGlobe for the website icon

// export default function Home() {
//   // CONFIGURATION
//   const websiteLink = "https://www.designhive.in/";
//   const whatsappNumber = "919999999999"; 
  
//   // IMAGES
//   const logoPath = "/Sunrise1-removebg-preview.png"; 
//   const showcaseImagePath = "/Livingroom.webp"; // <--- Make sure you have a 'project.jpg' in your public folder

//   // Brand Colors
//   const brandRed = "#a03232"; // Brick Red from your logo

//   return (
//     <main className="min-h-screen flex items-center justify-center bg-gray-50 relative overflow-hidden p-4">
      
//       {/* --- BACKGROUND BLOBS (The Sunrise Glow) --- */}
//       <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-yellow-400/20 rounded-full blur-[100px] animate-pulse"></div>
//       <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-orange-400/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>

//       {/* --- LOGO (Top Left Corner) --- */}
//       <div className="absolute top-6 left-6 z-20 w-32 md:w-48">
//         <Image 
//           src={logoPath} 
//           alt="Sunrise Designhive Logo" 
//           width={200} 
//           height={80} 
//           className="object-contain"
//           priority
//         />
//       </div>

//       {/* --- MAIN CARD --- */}
//       <div className="z-10 bg-white/60 backdrop-blur-xl border border-white/60 shadow-2xl rounded-3xl p-8 md:p-12 max-w-5xl w-full flex flex-col md:flex-row items-center justify-between gap-10 md:gap-20 transition-all duration-500 hover:shadow-[0_20px_60px_rgba(234,179,8,0.2)]">
        
//         {/* LEFT SIDE: TEXT CONTENT */}
//         <div className="flex-1 text-center md:text-left space-y-4">
//           <div className="space-y-1">
//             <h2 className="text-xl md:text-2xl font-medium text-gray-500 tracking-wide">
//               Welcome to
//             </h2>
//             <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
//               Sunrise <br />
//               <span className="text-transparent bg-clip-text" style={{ backgroundColor: brandRed, WebkitBackgroundClip: "text", color: "transparent" }}>
//                 Designhive
//               </span>
//             </h1>
//             <p className="text-gray-400 font-bold uppercase tracking-widest text-sm pt-2">
//               Interior | Construction
//             </p>
//           </div>
          
//           <div className="hidden md:block h-1 w-20 bg-yellow-400 rounded-full mt-6"></div>
//         </div>

//         {/* RIGHT SIDE: IMAGE & ACTIONS */}
//         <div className="flex flex-col items-center gap-6 w-full md:w-auto">
          
//           {/* Project Image Card (Replaces QR Code) */}
//           <div className="relative w-72 h-48 bg-white p-2 rounded-2xl shadow-lg border border-gray-100 transform transition-transform hover:scale-105 duration-300 group">
//              {/* Image Container */}
//              <div className="relative w-full h-full rounded-xl overflow-hidden bg-gray-100">
//                 {/* Fallback text if image is missing */}
//                 <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-xs text-center p-4">
//                   Add project.jpg to public folder
//                 </div>
                
//                 <Image 
//                     src={showcaseImagePath}
//                     alt="Designhive Project"
//                     fill
//                     className="object-cover"
//                 />
//              </div>
//           </div>

//           {/* Buttons Container */}
//           <div className="flex flex-col gap-3 w-full">
            
//             {/* Button 1: Visit Website (Red) */}
//             <Link 
//               href={websiteLink}
//               target="_blank"
//               style={{ backgroundColor: brandRed }}
//               className="group flex items-center justify-center gap-3 text-white px-8 py-3.5 rounded-full font-bold shadow-lg shadow-red-500/20 transition-all hover:-translate-y-1 hover:brightness-110"
//             >
//               <FaGlobe className="text-xl group-hover:rotate-12 transition-transform" />
//               <span>Visit Website</span>
//             </Link>

//             {/* Button 2: WhatsApp (Green) */}
//             <Link 
//               href={`https://wa.me/${whatsappNumber}?text=Hi%20Designhive,%20I%20would%20like%20to%20know%20more.`}
//               target="_blank"
//               className="group flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-3.5 rounded-full font-bold shadow-lg shadow-green-500/20 transition-all hover:-translate-y-1"
//             >
//               <FaWhatsapp className="text-xl group-hover:rotate-12 transition-transform" />
//               <span>Request estimate</span>
//             </Link>

//           </div>

//         </div>

//       </div>
//     </main>
//   );
// }

import Link from "next/link";
import Image from "next/image";
import { FaWhatsapp, FaGlobe } from "react-icons/fa";

export default function Home() {
  // CONFIGURATION
  const websiteLink = "https://www.designhive.in/";
  const whatsappNumber = "+919619995516"; 
  
  // IMAGES
  const logoPath = "/Sunrise1-removebg-preview.png"; 

  // Brand Colors
  const brandRed = "#a03232"; // Brick Red from your logo

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 relative overflow-hidden p-4">
      
      {/* --- BACKGROUND BLOBS (The Sunrise Glow) --- */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-yellow-400/20 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-orange-400/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>

      {/* --- LOGO (Top Left Corner) --- */}
      <div className="absolute top-6 left-6 z-20 w-32 md:w-48">
        <Image 
          src={logoPath} 
          alt="Sunrise Designhive Logo" 
          width={200} 
          height={80} 
          className="object-contain"
          priority
        />
      </div>

      {/* --- MAIN CARD --- */}
      <div className="z-10 bg-white/60 backdrop-blur-xl border border-white/60 shadow-2xl rounded-3xl p-8 md:p-12 max-w-5xl w-full flex flex-col md:flex-row items-center justify-between gap-10 md:gap-20 transition-all duration-500 hover:shadow-[0_20px_60px_rgba(234,179,8,0.2)]">
        
        {/* LEFT SIDE: TEXT CONTENT */}
        <div className="flex-1 text-center md:text-left space-y-4">
          <div className="space-y-1">
            <h2 className="text-xl md:text-2xl font-medium text-gray-500 tracking-wide">
              Welcome to
            </h2>
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
              Sunrise <br />
              <span className="text-transparent bg-clip-text" style={{ backgroundColor: brandRed, WebkitBackgroundClip: "text", color: "transparent" }}>
                Designhive
              </span>
            </h1>
            <p className="text-gray-400 font-bold uppercase tracking-widest text-sm pt-2">
              Interior | Construction
            </p>
          </div>
          
          <div className="hidden md:block h-1 w-20 bg-yellow-400 rounded-full mt-6"></div>
        </div>

        {/* RIGHT SIDE: VIDEO & ACTIONS */}
        <div className="flex flex-col items-center gap-6 w-full md:w-auto">
          
          {/* YouTube Video Card (Replaces Image) */}
          <div className="relative w-full md:w-80 aspect-video bg-black rounded-2xl shadow-lg overflow-hidden border border-gray-200 transform transition-transform hover:scale-105 duration-300 group">
             <iframe 
               width="100%" 
               height="100%" 
               src="https://www.youtube.com/embed/Xs1PFPG2Ijg?rel=0" 
               title="Designhive Showcase" 
               frameBorder="0" 
               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
               allowFullScreen
               className="rounded-2xl"
             ></iframe>
          </div>

          {/* Buttons Container */}
          <div className="flex flex-col gap-3 w-full">
            
            {/* Button 1: Visit Website (Red) */}
            <Link 
              href={websiteLink}
              target="_blank"
              style={{ backgroundColor: brandRed }}
              className="group flex items-center justify-center gap-3 text-white px-8 py-3.5 rounded-full font-bold shadow-lg shadow-red-500/20 transition-all hover:-translate-y-1 hover:brightness-110"
            >
              <FaGlobe className="text-xl group-hover:rotate-12 transition-transform" />
              <span>Visit Website</span>
            </Link>

            {/* Button 2: WhatsApp (Green) */}
            <Link 
              href={`https://wa.me/${whatsappNumber}?text=Hi%20Designhive,%20I%20would%20like%20to%20know%20more.`}
              target="_blank"
              className="group flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-3.5 rounded-full font-bold shadow-lg shadow-green-500/20 transition-all hover:-translate-y-1"
            >
              <FaWhatsapp className="text-xl group-hover:rotate-12 transition-transform" />
              <span>Request estimate</span>
            </Link>

          </div>

        </div>

      </div>
    </main>
  );
}