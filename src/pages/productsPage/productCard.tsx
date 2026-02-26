import { memo } from "react";
import type { Product } from "../../types/product.types";
import { useNavigate } from "react-router-dom";
import DeleteIcon from "@mui/icons-material/Delete";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useProductsStore } from "../../store/products.store";

const ProductCard = memo(({ images, title, description, id, price }: Product) => {
    const navigate = useNavigate();
    const { toggleFavorite, deleteProduct } = useProductsStore();
    const isFavorite = useProductsStore((state) =>
      state.includeInFavorites(id)
    );
    const handleCardClick = () => {
      navigate(`/products/${id}`);
    };

    const handleToggleFavorite = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      toggleFavorite(id);
    };

    const deleteProductHandler = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      deleteProduct(id);
    };

    return (
      <div
        onClick={handleCardClick}
        className="relative w-[200px] h-[320px] flex flex-col gap-2 cursor-pointer rounded-lg p-2 hover:shadow-md transition"
      >
        <div className="w-full h-[150px]">
          <img
            src={images[0]}
            alt={title}
            className="w-full h-full object-cover rounded"
          />
        </div>

        <div className="flex w-full justify-between items-center">
          <p className="font-semibold">{price} ₽</p>

          <div className="flex gap-3">
            <button
              onClick={deleteProductHandler}
              className="hover:text-red-500 transition"
            >
              <DeleteIcon />
            </button>

            <button
              onClick={handleToggleFavorite}
              className={`${
                isFavorite ? "text-red-500" : ""
              } hover:text-red-500 transition`}
            >
              <FavoriteIcon />
            </button>
          </div>
        </div>

        {/* Ограниченный заголовок */}
        <h3 className="text-sm font-medium line-clamp-2 min-h-[40px]">
          {title}
        </h3>

        {/* Ограниченное описание */}
        <p className="text-xs text-gray-500 line-clamp-3 min-h-[54px]">
          {description}
        </p>
      </div>
    );
  }
);

export default ProductCard;