import { useForm } from "react-hook-form";
import {
  type CreateProductForm,
  type CreateProductResponse,
} from "../../types/product.types";
import { brands, categories } from "../../utils/brands";
import { useState, useEffect } from "react";
import { useProductsStore } from "../../store/products.store";

const convertToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

const CreateProduct = () => {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<CreateProductForm>();

  const [preview, setPreview] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const { addProduct } = useProductsStore();

  const imageFiles = watch("images");

  const onSubmit = async (data: CreateProductForm) => {
    let images: string[] = [];

    if (data.images && data.images.length > 0) {
      const file = data.images[0];
      const base64 = await convertToBase64(file);
      images = [base64];
    }

    const product: CreateProductResponse = {
      title: data.title,
      description: data.description,
      price: Number(data.price),
      brand: data.brand,
      category: data.category,
      images,
    };

    addProduct(product);

    // успех
    setSuccessMessage("✅ Товар успешно добавлен!");
    reset();
    setPreview(null);

    setTimeout(() => {
      setSuccessMessage(null);
    }, 3000);
  };

  useEffect(() => {
    if (imageFiles && imageFiles.length > 0) {
      const file = imageFiles[0];
      const url = URL.createObjectURL(file);
      setPreview(url);

      return () => URL.revokeObjectURL(url);
    }
  }, [imageFiles]);

  return (
    <div className="w-full flex flex-col items-center gap-12">
      <h1 className="text-2xl font-semibold">Создание продукта</h1>

      {successMessage && (
        <div className="bg-green-100 text-green-700 px-4 py-2 rounded-md">
          {successMessage}
        </div>
      )}

      <form
        className="flex flex-col gap-4 w-full max-w-md"
        onSubmit={handleSubmit(onSubmit)}
      >
        {preview && (
          <img src={preview} alt="preview" className="w-40 rounded-md" />
        )}

        <input
          type="file"
          accept="image/png, image/jpeg, image/webp"
          {...register("images")}
        />
        <div>
          <input
            className={`border rounded-md py-2 px-4 w-full outline-none ${
              errors.title ? "border-red-500" : "border-gray-400"
            }`}
            type="text"
            placeholder="Введите название товара"
            {...register("title", {
              required: "Поле обязательно для заполнения",
              minLength: {
                value: 3,
                message: "Минимальная длина 3 символа",
              },
            })}
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">
              {errors.title.message}
            </p>
          )}
        </div>
        <div>
          <textarea
            placeholder="Введите описание"
            className={`border rounded-md py-2 px-4 w-full outline-none ${
              errors.description ? "border-red-500" : "border-gray-400"
            }`}
            {...register("description", {
              required: "Поле обязательно для заполнения",
            })}
          />
          {errors.description && (
            <p className="text-red-500 text-sm mt-1">
              {errors.description.message}
            </p>
          )}
        </div>
        <div>
          <input
            className={`border rounded-md py-2 px-4 w-full outline-none ${
              errors.price ? "border-red-500" : "border-gray-400"
            }`}
            type="number"
            placeholder="Введите цену"
            {...register("price", {
              required: "Поле обязательно для заполнения",
              min: {
                value: 0,
                message: "Минимальная цена 0",
              },
            })}
          />
          {errors.price && (
            <p className="text-red-500 text-sm mt-1">
              {errors.price.message}
            </p>
          )}
        </div>
        <div>
          <select
            className={`border rounded-md py-2 px-4 w-full outline-none ${
              errors.brand ? "border-red-500" : "border-gray-400"
            }`}
            {...register("brand", {
              required: "Поле обязательно",
            })}
          >
            <option value="">Выберите бренд</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
          {errors.brand && (
            <p className="text-red-500 text-sm mt-1">
              {errors.brand.message}
            </p>
          )}
        </div>
        <div>
          <select
            className={`border rounded-md py-2 px-4 w-full outline-none ${
              errors.category ? "border-red-500" : "border-gray-400"
            }`}
            {...register("category", {
              required: "Поле обязательно",
            })}
          >
            <option value="">Выберите категорию</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="text-red-500 text-sm mt-1">
              {errors.category.message}
            </p>
          )}
        </div>

        <button
          className="p-2 bg-black text-white rounded-lg hover:opacity-80 transition"
          type="submit"
        >
          Создать
        </button>
      </form>
    </div>
  );
};

export default CreateProduct;