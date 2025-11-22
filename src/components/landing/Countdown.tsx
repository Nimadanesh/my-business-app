// "use client";

// import React from "react";
// import IconMoneyWithdrawal from "../icons/IconMoneyWithdrawal";
// import IconMoneyConvert from "../icons/IconMoneyConvert";
// import IconFolderEdit from "../icons/IconFolderEdit";
// import { Card } from "../ui/card";

// const Countdown = ({ timeLeft, products }: any) => {
//   return (
//     <div className="flex flex-col justify-center align-middle items-center p-3 min-h-dvh">
//       {/* title */}
//       <div className="w-full flex flex-col justify-center align-middle items-center">
//         {/* <h1 className="font-semibold text-2xl">{defaults.title}</h1>
//         <p className="text-secondary-foreground mt-2">{defaults.description}</p> */}
//       </div>
//       {/* card */}
//       <Card className="flex flex-col justify-center align-middle items-center mt-12">
//         {/* <div className=""> */}
//         <h2 className="text-base font-semibold">
//           <span className="text-primary">ساندویچ پانل</span> مناسب پروژه خود را{" "}
//           <span className="text-primary">ارزان تر</span> و{" "}
//           <span className="text-primary">سریع تر</span> سفارش دهید
//         </h2>
//         <div className="mt-10 flex flex-col gap-6">
//           <div className="flex gap-2 justify-center align-middle items-center text-secondary-foreground">
//             <div>
//               <IconMoneyWithdrawal />
//             </div>
//             <div>رنج گسترده ای از پانل ها</div>
//           </div>
//           <div className="flex gap-2 justify-center align-middle items-center text-secondary-foreground">
//             <div>
//               <IconMoneyConvert />
//             </div>
//             <div>اتاق معمالات - فروش ویژه</div>
//           </div>
//           <div className="flex gap-2 justify-center align-middle items-center text-secondary-foreground">
//             <div>
//               <IconFolderEdit />
//             </div>
//             <div>امکان ثبت سفارش آنلاین</div>
//           </div>
//         </div>
//         {/* </div> */}
//       </Card>
//       {/* countdown */}
//       <div>
//         <h4 className="text-4xl text-center mt-8">به زودی</h4>
//         <div className="flex flex-row-reverse justify-center gap-4 mt-8">
//           <div>
//             <p className="bg-card px-4 py-3 rounded-sm border-[#0A335C] border">
//               {timeLeft.days.toString().padStart(2, "0")}
//             </p>
//             <p className="text-secondary-foreground text-center mt-3">روز</p>
//           </div>
//           <div>
//             <p className="bg-card px-4 py-3 rounded-sm border-[#0A335C] border">
//               {timeLeft.hours.toString().padStart(2, "0")}
//             </p>
//             <p className="text-secondary-foreground text-center mt-3">ساعت</p>
//           </div>
//           <div>
//             <p className="bg-card px-4 py-3 rounded-sm border-[#0A335C] border">
//               {timeLeft.minutes.toString().padStart(2, "0")}
//             </p>
//             <p className="text-secondary-foreground text-center mt-3">دقیقه</p>
//           </div>
//           <div>
//             <p className="bg-card px-4 py-3 rounded-sm border-[#0A335C] border">
//               {timeLeft.seconds.toString().padStart(2, "0")}
//             </p>
//             <p className="text-secondary-foreground text-center mt-3">ثانیه</p>
//           </div>
//         </div>
//       </div>
//       <div className="flex gap-4 border-primary border mx-3 rounded-sm p-4 mt-16 justify-center">
//         {/* <div>
//           <Logo />
//         </div> */}
//         <div className=""> ثبت شماره جهت دریافت سریع تر تخفیف ها </div>
//       </div>
//     </div>
//   );
// };

// export default Countdown;
