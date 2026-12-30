import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {getAllCategories, addCategory, updateCategory, deleteCategory} from "../../services/categoryService";
import "./ManageCategories.css";

function ManageCategories() {

    const [categories, setCategories] = useState([]);

    const [category, setCategory] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    const loadCategories = async () => {
        try {
            const response = await getAllCategories();

            console.log("Categories from backend:", response.data);

            setCategories(response.data);

        } catch (error) {
            console.error(error);
            toast.error("Failed to load categories.");
        }
    };

    useEffect(() => {
        loadCategories();
    }, []);

    const handleAddCategory = async () => {

        if (!category.trim()) {
            toast.error("Please enter a category.");
            return;
        }

        try {

            await addCategory({
                categoryName: category
            });

            toast.success("Category added successfully!");

            setCategory("");

            loadCategories();

        } catch (error) {
            console.error(error);
            toast.error("Failed to add category.");
        }
    };

    const handleEditCategory = (cat) => {
        setCategory(cat.categoryName);
        setEditId(cat.categoryId);
        setIsEditing(true);
    };

    const handleUpdateCategory = async () => {

    if (!category.trim()) {
        toast.error("Please enter a category.");
        return;
    }

    try {

        await updateCategory(editId, {
            categoryName: category
        });

        toast.success("Category updated successfully!");

        setCategory("");
        setEditId(null);
        setIsEditing(false);

        loadCategories();

    } catch (error) {
        console.error(error);
        toast.error("Failed to update category.");
    }

};

    const handleDeleteCategory = async (id) => {

    if (!window.confirm("Delete this category?")) return;

    try {

        await deleteCategory(id);

        toast.success("Category deleted successfully!");

        loadCategories();

    } catch (error) {

        console.error(error);

        toast.error("Failed to delete category.");

    }

};

    console.log(categories);

    return (
        <div className="manage-categories">

            <h2>Manage Categories</h2>

            <input
                type="text"
                placeholder="Category Name"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            />

            <button onClick={isEditing ? handleUpdateCategory : handleAddCategory}>
                {isEditing ? "Update Category" : "Add Category"}
            </button>

            <table>

                <thead>
                    <tr>
                        <th>#</th>
                        <th>Category</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {categories.map((cat) => (

                        <tr key={cat.categoryId}>

                            <td>{cat.categoryId}</td>

                            <td>{cat.categoryName}</td>

                            <td>
                                <button onClick={() => handleEditCategory(cat)}>Edit</button>
                                <button onClick={() => handleDeleteCategory(cat.categoryId)}>Delete</button>
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default ManageCategories;