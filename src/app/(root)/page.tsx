import Image from "next/image";
import StatusCard from "../../../components/StatusCard";

export default function Home() {
  return (
    <div className="bg-teal-600 w-screen min-h-screen pt-[60px] flex flex-row items-center justify-center max-sm:flex-col">
      <div id="dot_background" className="bg-teal-500 opacity-10 absolute rounded-full w-[200px] h-[200px] top-25 left-75"/>
      <div id="dot_background" className="bg-teal-500 opacity-15 absolute rounded-full w-[250px] h-[250px] top-35 left-55"/>
      <div id="dot_background" className="bg-teal-500 opacity-15 absolute rounded-full w-[300px] h-[300px] bottom-45 right-45"/>
      <div id="dot_background" className="bg-teal-500 opacity-10 absolute rounded-full w-[300px] h-[300px] bottom-15 right-85"/>  
      <div className="flex flex-col w-[40%] max-sm:w-full max-sm:px-4 h-[300px] justify-between items-center z-100">
        <h1 className="text-5xl font-semibold">Discover the Comprehensive Care You Deserve</h1>
        <h3 className="text-lg">AI-powered health monitoring that connects your wearable devices to provide personalized insights and predictive care recommendations.</h3>
        <div className="flex flex-row gap-8">
        <StatusCard amount="98%" description="ACCURACY"/>
        <StatusCard amount="24/7" description="MONITORING"/>
        <StatusCard amount="50K+" description="USERS"/>
        </div>
      </div>
      <div className="w-[40%] flex justify-center">
        <Image src="/health_app_mobile.png" alt="Mobile Health App Image" width={600} height={600} className="z-100 absolute top-40 right-30 max-sm:top-20 max-sm:right-10"/>
        <Image src="/doctor-new.webp" alt="Mobile Health App Image" width={400} height={400} className="z-100 absolute bottom-60 right-110"/>
      </div>
    </div>
  );
}
