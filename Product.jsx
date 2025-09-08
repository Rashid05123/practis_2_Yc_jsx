import { useParams } from "react-router-dom";

function Product({ addToCart }) {
  const { id } = useParams(); // Получаем ID товара из URL

  const handleAddToCart = () => {
    addToCart({ id: id }); // Вызываем функцию добавления в корзину
  };

  return (
    <div>
      <h2>Товар ID: {id}</h2>
      <button onClick={handleAddToCart}>Добавить в корзину</button>
    </div>
  );
}

export default Product;