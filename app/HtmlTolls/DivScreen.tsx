import Image from "next/image";
import H1 from "./H1";
import H2 from "./H2";
import H3 from "./H3";
import P from "./P";
import Pnormal from "./Pnormal";
import PencilRuler from "../Lucideicons/PencilRuler";
import Sofa from "../Lucideicons/Sofa";
import Sofa2 from "../Lucideicons/Sofa2";
import Headset from "../Lucideicons/Headset";
import Award from "../Lucideicons/Award";

import { Children } from "react";
import { imageOptimizer } from "next/dist/server/image-optimizer";
import Truck from "../Lucideicons/Truck";
import ShieldCheck from "../Lucideicons/ShieldCheck";
import Star from "../Lucideicons/Star";
import Smile from "../Lucideicons/Smile";
import Button from "../Compnents/Button";
import ArrowLeft from "../Lucideicons/ArrowLeft";

export default function DivScreen() {
  return (
    <section className="  w-full pt-[22em]   h-screen flex  justify-center  ">
      <div>
        <Image
          src="/CobraDecor4.webp"
          alt="تصميمات كوبرا ديكور - أثاث وديكور داخلي مودرن"
          fill
          priority
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 75vw, 100vw"
          className="object-cover  "
        />
      </div>
      <div className="z-10   bg-stone-800/90 border-2 border-solid border-[#a18667] rounded-2xl  min-h-[38em] py-2 p-0.5 w-[98%] md:w-[80%]  grid grid-cols-4 grid-rows-10 ">
        <header className=" row-span-2 col-span-4 text-center  flex flex-col items-center justify-center  ">
          <H1>تصميم يعكس شخصيتك</H1>
          <div className="w-[70%] h-0.5 my-1.5  bg-linear-to-r from-transparent via-[#f9d5a8] to-transparent opacity-50"></div>
          <P>نحول افكارك الى مساحات فريده تجمع بين الاناقه الجوده والراحه</P>
          <H2>استكشف خدمتنا</H2>
        </header>
        <div className=" row-span-2 col-span-4 flex justify-around  ">
          <article className=" text-center w-[30%] flex flex-col justify-center items-center">
            <PencilRuler />
            <H3>تصميم 3d</H3>
            <Pnormal>تصور واقعي قبل التنفيذ</Pnormal>
          </article>
          <article className=" text-center w-[30%] flex flex-col justify-center items-center">
            <Sofa />
            <H3>اثاث مخصص</H3>
            <Pnormal>تصميم والتنفيذ حسب احتياجاتك</Pnormal>
          </article>
          <article className=" text-center w-[30%] flex flex-col justify-center items-center">
            <Sofa2 />

            <H3>تصميم الداخلي</H3>
            <Pnormal>مساحات عصريه تتناسب مع ذوقك</Pnormal>
          </article>
        </div>

        <div className=" row-span-2 col-span-4 flex justify-around ">
          <article className=" text-center w-[30%] flex flex-col justify-center items-center">
            <Headset />
            <H3> دعم متواصل</H3>
            <Pnormal>فريقنا جاهز لخدمتك في اي وقت</Pnormal>
          </article>
          <article className=" w-[30%] flex flex-col justify-center items-center text-center ">
            <Award />
            <H3>جوده مضمونه</H3>
            <Pnormal>نستخدم افضل المواد لضمان المثانه</Pnormal>
          </article>
          <article className=" w-[30%] flex flex-col justify-center items-center text-center ">
            <Truck />
            <H3>توصيل والتركيب</H3>
            <Pnormal>خدمه سريعه ودقيقه في جميع المناطق</Pnormal>
          </article>
        </div>
        <div className=" row-span-1 col-span-4 text-center flex flex-col justify-center items-center ">
          <H2>لماذا تختار كوبرا ديكور؟</H2>
          <div className="w-[70%] h-0.5 my-1.5  bg-linear-to-r from-transparent via-[#f9d5a8] to-transparent opacity-50"></div>
        </div>
        <div className=" row-span-2 col-span-4 flex justify-around ">
          <article className=" w-[22.5%]  text-center flex flex-col items-center justify-center ">
            <ShieldCheck />
            <H3>100%</H3>
            <Pnormal>ضمان الجوده</Pnormal>
          </article>
          <article className=" w-[22.5%]  text-center flex flex-col items-center justify-center ">
            <Sofa />
            <H3>1200+</H3>
            <Pnormal>مشروع منفذ</Pnormal>
          </article>
          <article className=" w-[22.5%]  text-center flex flex-col items-center justify-center ">
            <Star />
            <H3>10+</H3>
            <Pnormal>سنوات خبره</Pnormal>
          </article>
          <article className=" w-[22.5%]  text-center flex flex-col items-center justify-center ">
            <Smile />
            <H3>800+</H3>
            <Pnormal>عميل سعيد</Pnormal>
          </article>
        </div>
        <footer className=" row-span-1 col-span-4 flex justify-center items-center "><Button title="تواصل معنا الان" href=""  > <ArrowLeft/></Button> </footer>
      </div>
    </section>
  );
}
