"use client";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function LoginForm({ setStep, setFormData, Data}: any) {

    const initialValues = {
        name: Data?.name || "",
        password: "",
    };

    const validationSchema = Yup.object({
        name: Yup.string()
            .matches(/^[a-zA-Zآ-ی\s]+$/, "نام کاربری معتبر نیست")
            .required("نام کاربری الزامی است"),
        password: Yup.string()
            .min(4, "رمز عبور حداقل ۴ کاراکتر باید باشد")
            .required("رمز عبور الزامی است"),
    });

    const handleSubmit = (values: any) => {
        const users = JSON.parse(localStorage.getItem("users") || "[]");
        
        const foundUser = users.find(
            (user: any) => user.name === values.name && user.password === values.password
        );
        
        if (!foundUser) {
            toast.error(" نام کاربری یا رمز عبور اشتباه است!", {
                position: "top-center",
                rtl: true,
                autoClose: 3000,
            });
            return;
        }
        
        const userData = {
            ...foundUser,
            loggedIn: true,
        };
        
        setFormData(userData);
        localStorage.setItem("user", JSON.stringify(userData));
        
        toast.success(" با موفقیت وارد شدید!", {
            position: "top-center",
            rtl: true,
            autoClose: 1500,
        });
        
        setTimeout(() => {
            window.location.href = "/";
        }, 1500);
    };

    return (
        <div
            className="w-full  min-h-screen flex flex-col items-center justify-center fixed overflow-hidden"
            style={{
                background: "linear-gradient(175deg, #ffffff 0%, #ffffff 45%, #06846F 40%, #54BEE8 100%)"
            }}
        >
            <ToastContainer position="top-center" rtl={true} />
            
            <div className="absolute top-0 left-0 right-0 flex justify-between items-center px-8 py-6 z-10">
                <div className="text-gray-600 flex items-center justify-center gap-2">
                    <button
                        onClick={() => setStep(2)}
                        className="text-[#ffff] bg-[#208D8E] rounded-md px-8 py-1.5 hover:text-[#54BEE8] font-semibold transition-colors"
                    >
                        ثبت‌نام
                    </button>
                    ثبت‌نام نکردی؟{" "}
                </div>
                <h1 className="text-2xl font-bold text-gray-800">تسک منیجر</h1>
            </div>

            <div className="bg-white  translate-y-[-20%] rounded-2xl shadow-2xl p-4 w-full max-w-xl z-20">
                <div className="text-center mb-3">
                    <h2 dir="rtl" className="text-2xl font-bold text-gray-800">به تسک منیجر خوش برگشتی :)</h2>
                </div>

                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    <Form className="space-y-3">
                        <div>
                            <label className="block text-sm text-right text-gray-700 font-medium mb-1">نام کاربری</label>
                            <Field
                                type="text"
                                name="name"
                                className="w-full p-1 rounded-md border border-[#AAAAAA] focus:border-[#1DAEFF] focus:ring-2 focus:ring-[#1DAEFF]/30 outline-none transition text-gray-600 text-right"
                                placeholder="نام کاربری خود را وارد کنید"
                            />
                            <ErrorMessage name="name" component="div" className="text-red-500 text-sm mt-1 text-right" />
                        </div>

                        <div>
                            <label className="block text-right text-gray-700 font-medium mb-1">رمز عبور</label>
                            <Field
                                type="password"
                                name="password"
                                className="p-1 rounded-md border text-gray-700 border-[#AAAAAA] w-full focus:border-[#1DAEFF] focus:ring-2 focus:ring-[#1DAEFF]/30 outline-none transition text-right"
                                placeholder="رمز عبور خود را وارد کنید"
                            />
                            <ErrorMessage name="password" component="div" className="text-red-500 text-sm text-right" />
                        </div>

                        <div className="flex justify-end -translate-y-1.5 text-sm">
                            <button
                                onClick={() => setStep(3)}
                                type="button"
                                className="text-[#1e1e1ed0] cursor-pointer underline font-medium hover:text-[#208D8E] transition-colors"
                            >
                                رمز عبور خود را فراموش کرده‌اید؟
                            </button>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-[#208D8E] hover:bg-[#1a6f6f] p-1.5 rounded-[6px] font-bold text-white transition duration-200 mt-2"
                        >
                            ورود
                        </button>
                    </Form>
                </Formik>
                
                <div className="text-gray-600 flex items-center justify-center mt-3 gap-2">
                    <button
                        onClick={() => setStep(2)}
                        className="text-[#06846F] hover:text-[#54BEE8] font-semibold transition-colors"
                    >
                        ثبت‌نام
                    </button>
                    ثبت‌نام نکردی؟{" "}
                </div>
            </div>
        </div>
    );
}

export default LoginForm;