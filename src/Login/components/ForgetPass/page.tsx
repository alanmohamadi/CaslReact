
"use client";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";

function ForgetPass({ setStep, setFormData, Data }: any) {

    const initialValues = {
        email: Data?.email || "",
    };

    const validationSchema = Yup.object({
        email: Yup.string()
            .email("ایمیل معتبر نیست")
            .required("ایمیل الزامی است"),
    });

    const handleSubmit = (values: any) => {

        setFormData({ ...Data, email: values.email });
        localStorage.setItem("resetEmail", values.email);
        
        const users = JSON.parse(localStorage.getItem("users") || "[]");
        const userExists = users.some((user: any) => user.email === values.email);
        
        if (!userExists) {
            alert(" کاربری با این ایمیل یافت نشد!");
            return;
        }
        
        const fakeToken = Math.random().toString(36).substring(7);
        localStorage.setItem("resetToken", fakeToken);
        
        setStep(4);
    };

    return (
        <div
            className="w-full min-h-screen flex flex-col items-center justify-center fixed overflow-hidden"
            style={{
                background: "linear-gradient(175deg, #ffffff 0%, #ffffff 45%, #06846F 40%, #54BEE8 100%)"
            }}
        >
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

            <div className="bg-white rounded-2xl translate-y-[-20%]  shadow-2xl p-4 w-full max-w-lg z-20">
                <div className="text-center mb-3">
                    <h2 dir="rtl" className="text-2xl font-bold text-gray-800">فراموشی رمز عبور</h2>
                </div>

                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    <Form className="space-y-3">
                        <div>
                            <label className="block text-sm text-right text-gray-700 font-medium mb-1">
                                ایمیل خود را وارد کنید
                            </label>
                            <Field
                                type="email"
                                name="email"
                                className="w-full p-1 rounded-md border border-[#AAAAAA] focus:border-[#1DAEFF] focus:ring-2 focus:ring-[#1DAEFF]/30 outline-none transition text-gray-600 text-right"
                            />
                            <ErrorMessage 
                                name="email" 
                                component="div" 
                                className="text-red-500 text-sm mt-1 text-right" 
                            />
                        </div>
                        
                        <button
                            type="submit"
                            className="w-full bg-[#208D8E] hover:bg-[#1a6f6f] p-1.5 rounded-[6px] font-bold text-white transition duration-200 mt-2"
                        >
                            دریافت ایمیل بازیابی رمز عبور
                        </button>
                    </Form>
                </Formik>
                
                <div className="text-gray-600 flex items-center justify-center mt-3 gap-2">
                    <button
                        onClick={() => setStep(1)}
                        className="text-[#06846F] hover:text-[#54BEE8] font-semibold transition-colors"
                    >
                        بازگشت
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ForgetPass;