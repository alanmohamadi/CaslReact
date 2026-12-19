"use client";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ResetPassword({ setStep, Data, setFormData }: any) {

    const initialValues = {
        password: "",
        confirmPassword: "",
    };

    const validationSchema = Yup.object({
        password: Yup.string()
            .min(4, "رمز عبور حداقل ۴ کاراکتر باید باشد")
            .required("رمز عبور الزامی است"),
        confirmPassword: Yup.string()
            .oneOf([Yup.ref("password")], "رمز عبور با تکرار آن مطابقت ندارد")
            .required("تکرار رمز عبور الزامی است"),
    });

    const handleSubmit = (values: any) => {
        const resetEmail = localStorage.getItem("resetEmail");

        if (!resetEmail) {
            toast.error(" ایمیلی یافت نشد!");
            setTimeout(() => setStep(3), 2000);
            return;
        }

        const users = JSON.parse(localStorage.getItem("users") || "[]");
        const userIndex = users.findIndex((user: any) => user.email === resetEmail);

        if (userIndex === -1) {
            toast.error(" کاربری با این ایمیل یافت نشد!");
            setTimeout(() => setStep(3), 2000);
            return;
        }

        users[userIndex].password = values.password;
        localStorage.setItem("users", JSON.stringify(users));

        const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
        if (currentUser.email === resetEmail) {
            currentUser.password = values.password;
            localStorage.setItem("user", JSON.stringify(currentUser));
        }

        setFormData({ ...Data, email: resetEmail, password: values.password });

        localStorage.removeItem("resetToken");
        localStorage.removeItem("resetEmail");

        toast.success(" رمز عبور با موفقیت تغییر کرد!");

        setTimeout(() => setStep(1), 2000);
    };

    return (
        <div
            className="w-full min-h-screen flex flex-col items-center justify-center fixed overflow-hidden"
            style={{
                background: "linear-gradient(175deg, #ffffff 0%, #ffffff 45%, #06846F 40%, #54BEE8 100%)"
            }}
        >
            <ToastContainer position="top-center" rtl={true} />

            <div className="bg-white translate-y-[-20%]  rounded-2xl shadow-2xl p-4 w-full max-w-lg z-20">
                <div className="text-center mb-3">
                    <h3 className="text-2xl font-bold text-gray-700 mt-2">تغییر رمز عبور</h3>
                </div>

                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    <Form className="space-y-3">
                        <div>
                            <label className="block text-sm text-right text-gray-700 font-medium mb-1">
                                رمز عبور جدید را وارد کنید
                            </label>
                            <Field
                                type="password"
                                name="password"
                                className="w-full p-1 rounded-md border border-[#AAAAAA] focus:border-[#1DAEFF] focus:ring-2 focus:ring-[#1DAEFF]/30 outline-none transition text-gray-600 text-right"
                            />
                            <ErrorMessage name="password" component="div" className="text-red-500 text-sm mt-1 text-right" />
                        </div>

                        <div>
                            <label className="block text-sm text-right text-gray-700 font-medium mb-1">
                                تکرار رمز عبور
                            </label>
                            <Field
                                type="password"
                                name="confirmPassword"
                                className="w-full p-1 rounded-md border border-[#AAAAAA] focus:border-[#1DAEFF] focus:ring-2 focus:ring-[#1DAEFF]/30 outline-none transition text-gray-600 text-right"
                            />
                            <ErrorMessage name="confirmPassword" component="div" className="text-red-500 text-sm mt-1 text-right" />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-[#208D8E] hover:bg-[#1a6f6f] p-1.5 rounded-[6px] font-bold text-white transition duration-200 mt-2"
                        >
                            اعمال تغییرات
                        </button>
                    </Form>
                </Formik>
            </div>
        </div>
    );
}

export default ResetPassword;