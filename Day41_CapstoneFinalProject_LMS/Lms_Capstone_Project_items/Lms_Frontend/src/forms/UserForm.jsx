import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

function UserForm() {
  const initialValues = {
    userId: "",
    userName: "",
    email: "",
    phone: "",
  };

  const validationSchema = Yup.object({
    userId: Yup.number()
      .required("User ID is required"),

    userName: Yup.string()
      .required("User Name is required")
      .min(3, "Minimum 3 characters"),

    email: Yup.string()
      .required("Email is required")
      .email("Invalid email format"),

    phone: Yup.string()
      .required("Phone number is required")
      .matches(/^[0-9]{10}$/, "Phone number must be 10 digits"),
  });

  const onSubmit = (values, { resetForm }) => {
    toast.success("User Form Submitted Successfully!");
    console.log(values);
    resetForm();
  };

  return (
    <div>
      <h2>User Form (Formik + Yup)</h2>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        <Form>

          <div>
            <label>User ID:</label>
            <br />
            <Field
              type="number"
              name="userId"
            />
            <br />
            <ErrorMessage
              name="userId"
              component="p"
              style={{ color: "red" }}
            />
          </div>

          <div>
            <label>User Name:</label>
            <br />
            <Field
              type="text"
              name="userName"
            />
            <br />
            <ErrorMessage
              name="userName"
              component="p"
              style={{ color: "red" }}
            />
          </div>

          <div>
            <label>Email:</label>
            <br />
            <Field
              type="email"
              name="email"
            />
            <br />
            <ErrorMessage
              name="email"
              component="p"
              style={{ color: "red" }}
            />
          </div>

          <div>
            <label>Phone Number:</label>
            <br />
            <Field
              type="text"
              name="phone"
            />
            <br />
            <ErrorMessage
              name="phone"
              component="p"
              style={{ color: "red" }}
            />
          </div>

          <br />
          <button type="submit">
            Submit
          </button>

        </Form>
      </Formik>
    </div>
  );
}

export default UserForm;