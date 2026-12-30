import { useEffect, useState } from "react";
import { getAllCategories } from "../../services/categoryService";
import "./Categories.css";
import {useNavigate} from "react-router-dom";

function Categories() {

  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  const loadCategories = async () => {
    try {

      const response = await getAllCategories();

      setCategories(response.data);

    } catch (error) {

      console.error(error);

    }
  };


  useEffect(() => {
    loadCategories();
  }, []);


  return (
    <section className="categories-page">

      <h1>Library Categories</h1>

      <p>
        Every shelf opens the door to a different world.
      </p>
      


      <div className="category-grid">

        {categories.map((category) => (

          <div
              key={category.categoryId}
              className="category-card"
              onClick={() =>
                  navigate(`/books?category=${encodeURIComponent(category.categoryName)}`)
              }
          >

              <h2>{category.categoryName}</h2>

          </div>

        ))}

      </div>


    </section>
  );
}

export default Categories;