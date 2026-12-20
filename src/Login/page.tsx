// import { useState } from "react"
// import LoginForm from "./components/LoginForm/page";
// import Register from "./components/Register/page";
// import ForgetPass from "./components/ForgetPass/page";
// import ResetPassword from "./components/ResetPassword/page";
// import SuccessForget from "./components/SuccessForget/page";

// interface user {
//   id?: number | string
//   password?: string
//   name?: string
//   email?: string
//   token?: string
// }

// function Login() {

//   const [Step, setStep] = useState(1);

//   const [FormData, setFormData] = useState<user>({
//     id: "",
//     password: "",
//     email: "",
//     name: "",
//     token: ""
//   });

//   switch (Step) {
//     case 1:
//       return <LoginForm setStep={setStep} Step={Step} Data={FormData} setFormData={setFormData} />;
//     case 2:
//       return <Register setStep={setStep} Step={Step} Data={FormData} setFormData={setFormData} />;
//     case 3:
//       return <ForgetPass setStep={setStep} Step={Step} Data={FormData} setFormData={setFormData} />
//     case 4:
//       return <SuccessForget setStep={setStep} />;
//     case 5:
//       return <ResetPassword setStep={setStep} Data={FormData} setFormData={setFormData} />;
//     default:
//       return null;
//   }


// export default Login;





import { useState } from "react";
import LoginForm from "./components/LoginForm/page";
import Register from "./components/Register/page";
import ForgetPass from "./components/ForgetPass/page";
import ResetPassword from "./components/ResetPassword/page";
import SuccessForget from "./components/SuccessForget/page";

interface user {
  id?: number | string;
  password?: string;
  name?: string;
  email?: string;
  token?: string;
}

function Login() {
  const [Step, setStep] = useState(1);

  const [FormData, setFormData] = useState<user>({
    id: "",
    password: "",
    email: "",
    name: "",
    token: "",
  });

  return (
    <>
      {Step === 1 && (<LoginForm setStep={setStep} Step={Step} Data={FormData} setFormData={setFormData} />)}

      {Step === 2 && (<Register setStep={setStep} Step={Step} Data={FormData} setFormData={setFormData} />)}

      {Step === 3 && (<ForgetPass setStep={setStep} Step={Step} Data={FormData} setFormData={setFormData} />)}

      {Step === 4 && <SuccessForget setStep={setStep} />}

      {Step === 5 && (<ResetPassword setStep={setStep} Data={FormData} setFormData={setFormData} />)}
    </>
  );
}

export default Login;