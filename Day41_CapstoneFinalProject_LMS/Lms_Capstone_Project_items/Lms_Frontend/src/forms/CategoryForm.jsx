import { useRef, useState } from "react";

function CategoryForm() {
  const categoryIdRef = useRef();
  const categoryNameRef = useRef();

  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    let temp = {};

    const categoryId = categoryIdRef.current.value;
    const categoryName = categoryNameRef.current.value;

    if (!categoryId) {
      temp.categoryId = "Category ID is required";
    }

    if (!categoryName) {
      temp.categoryName = "Category Name is required";
    }

    setErrors(temp);

    if (Object.keys(temp).length === 0) {
      toast.success("Category Form Submitted Successfully!");

      console.log({
        categoryId,
        categoryName,
      });

      categoryIdRef.current.value = "";
      categoryNameRef.current.value = "";
    }
  };

  return (
    <div>
      <h2>Category Form (Uncontrolled Form)</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Category ID:</label><br />
          <input type="number" ref={categoryIdRef} />
          <p style={{ color: "red" }}>
            {errors.categoryId}
          </p>
        </div>

        <div>
          <label>Category Name:</label><br />
          <input type="text" ref={categoryNameRef} />
          <p style={{ color: "red" }}>
            {errors.categoryName}
          </p>
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default CategoryForm;