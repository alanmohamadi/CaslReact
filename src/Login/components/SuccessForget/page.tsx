"use client";
import { useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function SuccessForget({ setStep }: any) {

    useEffect(() => {
        const timer = setTimeout(() => {
            toast.success(
                <div  className="text-right">
                    
                    <button
                        onClick={() => {
                            setStep(5);
                            toast.dismiss();
                        }}
                        className="mt-3 w-full bg-[#208D8E] hover:bg-[#1a6f6f] text-white text-xs font-bold py-2 px-4 rounded-lg transition-colors"
                    >
                        کلیک کنید تا به صفحه تغییر رمز عبور بروید
                    </button>
                    <p className="text-xs text-gray-400 mt-3 text-center">
                        (این لینک به مدت ۱ ساعت معتبر است)
                    </p>
                </div>,
                {
                    position: "top-center",
                    autoClose: false,
                    closeOnClick: false,
                    draggable: false,
                    closeButton: true,
                    rtl: true,
                }
            );
        }, 2000);

        return () => clearTimeout(timer);
    }, [setStep]);

    return (
        <div
            className="w-full fixed min-h-screen flex flex-col items-center justify-center  overflow-hidden"
            style={{
                background: "linear-gradient(175deg, #ffffff 0%, #ffffff 45%, #06846F 40%, #54BEE8 100%)"
            }}
        >
            <ToastContainer
                position="top-center"
                rtl={true}
                style={{ width: "420px" }}
            />

            <div className="absolute top-0 left-0 right-0 flex justify-between items-center px-8 py-6 z-10">
                <div className="text-gray-600 flex items-center justify-center gap-2">
                    <button
                        onClick={() => setStep(1)}
                        className="text-[#ffff] bg-[#208D8E] rounded-md px-8 py-1.5 hover:text-[#54BEE8] font-semibold transition-colors"
                    >
                        ورود
                    </button>
                    قبلا ثبت‌نام کرده‌ای؟
                </div>
                <h1 className="text-2xl font-bold text-gray-800">تسک منیجر</h1>
            </div>

            <div className="bg-white translate-y-[-50%] rounded-2xl shadow-2xl p-4 w-full max-w-lg z-20">
                <div className="text-center font-black">
                    <h3 className="text-2xl font-bold text-gray-900 mt-2">فراموشی رمز عبور</h3>
                </div>

                <div className="text-center py-6">

                    <p dir="rtl" className="text-gray-700 text-base font-medium">
                        لینک تغییر رمز عبور برای شما ایمیل شد. لطفا ایمیل خود را بررسی کنید.                    </p>

                </div>

            </div>
        </div>
    );
}

export default SuccessForget;