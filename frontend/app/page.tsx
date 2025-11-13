"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Variants } from "framer-motion";

const fadeUp: Variants = {
  initial: { opacity: 0, y: 50 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7, // Animation duration
      ease: [0.17, 0.55, 0.55, 1], // Custom easing
    },
  },
};

export default function Home() {
  return (
    <>
      <div className="min-h-100vh bg-[#ffffff] overflow-hidden">
        {/* Header section */}
        <div className="flex flex-row justify-between items-center py-2 px-3 sm:px-5 mt-3">
          <a
            href="/"
            className="font-serif font-bold text-[#2d3142] no-underline
          text-4xl overflow-hidden -mb-20 -mt-15"
          >
            <Image src={"/logo.png"} alt="logo" width={250} height={200} />
          </a>

          {/* Sign in / Sign up section */}
          <div className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-5 items-center">
            <a
              href="/signin"
              className="font-serif text-[20px] text-center text-[#2d3142] no-underline hover:text-[#ba2a82]"
            >
              Sign in
            </a>
            <a
              href="/signup"
              className="flex font-serif justify-center items-center w-30 bg-[#df3488] text-[#f8f0fb] h-10 rounded-3xl text-[20px] font-medium 
            cursor-pointer no-underline transition-colors duration-300 hover:bg-[#ba2a82]"
            >
              Sign up
            </a>
          </div>
        </div>
        {/* <hr className="border-t border-gray-400 my-5" /> */}

        {/* Main section */}
        <div className="flex flex-col sm:flex-row-reverse justify-between items-center mt-5 sm:-mt-10 px-3 sm:px-5 max-w-[1200px] mx-auto">
          <motion.div
            className="ml-2 font-serif mt-5 sm:mt:20 text-center sm:text-left grow"
            variants={fadeUp}
            initial="initial"
            animate="animate"
          >
            <p className="text-[36px] sm:text-[48px] text-[#211a1d]">
              Know the flow,{" "}
            </p>
            <p className="text-[36px] sm:text-[48px] text-[#211a1d] font-bold ml-0 sm:ml-7 mt-1">
              Own the future. 🚀
            </p>
            <p className="text-[16px] sm:text-[18px] text-[#6b7280] mt-3 max-w-[450px] mx-auto sm:mx-0">
              See exactly where your money goes, Gain control of your spending
              and reach your goals faster.
            </p>
          </motion.div>
          <motion.div
            variants={fadeUp}
            initial="initial"
            animate="animate"
            className="mt-5 sm:mt-0 sm:min-w-[400px] md:min-w-[500px] lg:min-w-[700px] max-w-[700px] overflow-hidden"
          >
            <Image
              src={"./home_img.svg"}
              alt="Happy woman"
              width={700}
              height={700}
              style={{
                marginTop: -30,
                width: "100%",
                height: "auto",
              }}
              priority
            />
          </motion.div>
        </div>
      </div>
    </>
  );
}
