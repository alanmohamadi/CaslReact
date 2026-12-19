"use client";
import { useState } from "react"
import LoginForm from "./components/LoginForm/page";
import Register from "./components/Register/page";
import ForgetPass from "./components/ForgetPass/page";
import ResetPassword from "./components/ResetPassword/page";
import SuccessForget from "./components/SuccessForget/page";

interface user {
  id?: number | string
  password?: string
  name?: string
  email?: string
  token?: string
}

function Login() {

  const [Step, setStep] = useState(1);

  const [FormData, setFormData] = useState<user>({
    id: "",
    password: "",
    email: "",
    name: "",
    token: ""
  });

  switch (Step) {
    case 1:
      return <LoginForm setStep={setStep} Step={Step} Data={FormData} setFormData={setFormData} />;
    case 2:
      return <Register setStep={setStep} Step={Step} Data={FormData} setFormData={setFormData} />;
    case 3:
      return <ForgetPass setStep={setStep} Step={Step} Data={FormData} setFormData={setFormData} />
    case 4:
      return <SuccessForget setStep={setStep} />;
    case 5:
      return <ResetPassword setStep={setStep} Data={FormData} setFormData={setFormData} />;
    default:
      return null;
  }

  // return (
  //   <>
  //     {Step === 1 && <LoginForm />}
  //     {Step === 2 && <LoginForm />}
  //     {Step === 3 && <LoginForm />}
  //     {Step === 4 && <LoginForm />}
  //     {Step === 5 && <LoginForm />}
  //     {Step === 6 && <LoginForm />}
  //   </>
  // )
}

export default Login;