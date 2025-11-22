// import React, { useEffect, useState } from "react";
// import { Input } from "../ui/input";
// import { cn } from "@/lib/utils";

// export default function TmpEnterPasswordToShowLanding({
//   isFade,
//   setIsFade,
//   isHidden,
//   setIsHidden,
// }: any) {
//   const [showContent, setShowContent] = useState(false);

//   useEffect(() => {
//     setTimeout(() => {
//       setShowContent(true);
//     }, 1500);
//   }, []);

//   if (isHidden) return <></>;

//   return (
//     <div
//       className={cn(
//         "min-h-dvh",
//         isFade ? "opacity-0" : "opacity-100",
//         isHidden ? "hidden" : "flex",
//         "transition-opacity duration-700 delay-1000 fixed w-full h-full z-50 bg-background top-0 left-0 flex flex-col justify-center align-middle items-center",
//       )}
//     >
//       {showContent && (
//         <>
//           <div className="w-full flex flex-col justify-center align-middle items-center">
//             {/* <h1 className="font-semibold text-2xl">{defaults.title}</h1>
//             <p className="text-secondary-foreground mt-2">{defaults.description}</p> */}
//           </div>
//           <div className="max-w-96 px-8 mt-4">
//             <Input
//               type="password"
//               disabled={isFade}
//               onChange={(e) => {
//                 if (e.target.value.trim().length >= 4) {
//                   setIsFade(true);
//                   setTimeout(() => {
//                     setIsHidden(true);
//                   }, 2000);
//                 }
//               }}
//             />
//           </div>
//         </>
//       )}
//     </div>
//   );
// }
