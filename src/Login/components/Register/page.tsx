"use client";

import { ErrorMessage, Field, Form, Formik } from "formik";
import { useState } from "react";
import * as Yup from "yup";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Register({ setStep, setFormData, Data, Step }: any) {

    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [isChecked, setIsChecked] = useState<boolean>(false);

    const validationSchema = Yup.object({
        name: Yup.string()
            .matches(/^[a-zA-Zآ-ی\s]+$/, "نام کاربری معتبر نیست")
            .required("نام کاربری الزامی است"),
        email: Yup.string()
            .email("ایمیل معتبر نیست")
            .required("ایمیل الزامی است"),
        password: Yup.string()
            .min(4, "رمز عبور حداقل ۴ کاراکتر باید باشد")
            .required("رمز عبور الزامی است"),
    });

    const initialValues = {
        name: Data?.name || "",
        email: Data?.email || "",
        password: "",
    };

    const handleOpenModal = () => {
        setIsModalOpen(true);
    };
    
    const handleCloseModal = () => {
        setIsModalOpen(false);
    };
    
    const handleSubmit = (values: any) => {

        if (!isChecked) {
            toast.warning("لطفاً قوانین و مقررات را بپذیرید!", {
                position: "top-center",
                rtl: true,
            });
            return;
        }
        
        const existingUsers = JSON.parse(localStorage.getItem("users") || "[]");
        
        const emailExists = existingUsers.some((user: any) => user.email === values.email);
        
        if (emailExists) {
            toast.error(" این ایمیل قبلاً ثبت شده است!", {
                position: "top-center",
                rtl: true,
            });
            return;
        }
        
        const nameExists = existingUsers.some((user: any) => user.name === values.name);
        
        if (nameExists) {
            toast.error(" این نام کاربری قبلاً ثبت شده است!", {
                position: "top-center",
                rtl: true,
            });
            return;
        }
        
        const newUser = {
            id: Date.now(),
            name: values.name,
            email: values.email,
            password: values.password,
            loggedIn: true,
            createdAt: new Date().toISOString(),
        };
        
        const updatedUsers = [...existingUsers, newUser];
        localStorage.setItem("users", JSON.stringify(updatedUsers));
        
        localStorage.setItem("user", JSON.stringify(newUser));
        
        setFormData(newUser);
        
        toast.success(" ثبت‌نام با موفقیت انجام شد!", {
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
            className="w-full min-h-screen flex flex-col items-center justify-center fixed overflow-hidden"
            style={{
                background: "linear-gradient(175deg, #ffffff 0%, #ffffff 45%, #06846F 40%, #54BEE8 100%)"
            }}
        >
            <ToastContainer position="top-center" rtl={true} />
            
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

            <div className="bg-white translate-y-[-20%]  rounded-2xl shadow-2xl p-4 w-full max-w-lg z-20">
                <div className="text-center mb-3">
                    <h2 dir="rtl" className="text-2xl font-bold text-gray-800">به ثبت نام تسک منیجر خوش آمدید</h2>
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
                            <label className="block text-sm text-right text-gray-700 font-medium mb-1">ایمیل</label>
                            <Field
                                type="email"
                                name="email"
                                className="w-full p-1 rounded-md border border-[#AAAAAA] focus:border-[#1DAEFF] focus:ring-2 focus:ring-[#1DAEFF]/30 outline-none transition text-gray-600 text-right"
                            />
                            <ErrorMessage name="email" component="div" className="text-red-500 text-sm mt-1 text-right" />
                        </div>
                        
                        <div>
                            <label className="block text-right text-gray-700 font-medium mb-1">رمز عبور</label>
                            <Field
                                type="password"
                                name="password"
                                className="p-1 rounded-md border  text-gray-700 border-[#AAAAAA] w-full focus:border-[#1DAEFF] focus:ring-2 focus:ring-[#1DAEFF]/30 outline-none transition text-right"
                                placeholder="رمز عبور خود را وارد کنید"
                            />
                            <ErrorMessage name="password" component="div" className="text-red-500 text-sm text-right" />
                        </div>

                        <div className="flex justify-end gap-1.5 text-gray-800 text-sm">
                            <p className="flex justify-center items-center gap-1">
                                را می‌پذیرم
                                <span className="underline cursor-pointer text-[#208D8E] hover:text-[#54BEE8]" onClick={handleOpenModal}>
                                    قوانین و مقررات
                                </span>
                            </p>
                            <input 
                                type="checkbox" 
                                checked={isChecked}
                                onChange={(e) => setIsChecked(e.target.checked)}
                                className="cursor-pointer"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-[#208D8E] hover:bg-[#1a6f6f] p-1.5 rounded-[6px] font-bold text-white transition duration-200 mt-1"
                        >
                            ثبت‌نام
                        </button>
                    </Form>
                </Formik>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-xs backdrop-brightness-75 bg-black/50">
                    <div className="bg-white p-4 flex flex-col text-[#1e1e1e] gap-8 rounded-xl shadow-xl w-full max-w-xl max-h-[80vh] overflow-auto">
                        <div className="flex gap-2 w-full flex-col justify-center">
                            <div className="w-full flex justify-between items-center">
                                <span
                                    className="cursor-pointer text-2xl font-bold hover:text-red-500 transition-colors"
                                    onClick={handleCloseModal}
                                >
                                    ×
                                </span>
                                <p className="font-black text-2xl text-center flex-1">
                                    قوانین و مقررات
                                </p>
                            </div>
                            
                            <div className="mt-3">
                                <p className="text-right text-[13.5px] font-bold  ">
                                    لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد.
                                </p>
                            </div>
                            
                            <ul dir="rtl" className="p-3 flex flex-col list-disc font-bold text-[13.5px] gap-3 text-right">
                                <li>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است.</li>
                                <li>و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده.</li>
                                <li>شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد.</li>
                                <li>در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی.</li>
                                <li>جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.</li>
                            </ul>
                            
                         
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Register;