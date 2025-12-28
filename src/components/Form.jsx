import { Formik, Form } from "formik";
import * as Yup from "yup";
import Input from "./Input";

const validationSchema = Yup.object({
  name: Yup.string()
    .min(2, "Мінімум 2 символи")
    .required("Імʼя обовʼязкове"),
  email: Yup.string()
    .email("Невірний формат email")
    .required("Email обовʼязковий"),
  password: Yup.string()
    .min(6, "Пароль мінімум 6 символів")
    .required("Пароль обовʼязковий"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Паролі не співпадають")
    .required("Підтвердження пароля обовʼязкове"),
});

const MyForm = () => {
  const initialValues = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  };

  const onSubmit = (values, helpers) => {
    console.log("Submitted data:", values);
    // Красивое уведомление
    setTimeout(() => {
      alert("🎉 Форма успішно відправлена! 🎉");
      helpers.resetForm();
    }, 100);
  };

  return (
    <div className="card">
      <h2>✨ Реєстрація ✨</h2>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {({ isValid, dirty }) => (
          <Form className="form" noValidate>
            <Input name="name" label="Імʼя" />
            <Input name="email" type="email" label="Email" />
            <Input name="password" type="password" label="Пароль" />
            <Input
              name="confirmPassword"
              type="password"
              label="Підтвердьте пароль"
            />

            <button
              className="button"
              type="submit"
              disabled={!(isValid && dirty)}
            >
              <span>🚀 Відправити</span>
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default MyForm;
