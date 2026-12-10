import { useCart } from "../context/CartContext";
import { Minus, Plus, Trash2 } from "lucide-react";

export default function CartItem({ item }) {
  const { dispatch } = useCart();
  return (
    <div className="rounded-3xl border-neutral-300 xl:w-11/12">
      <div className="flex flex-col gap-6 border-b border-neutral-300 px-4 py-6 sm:flex-row sm:items-center">
        <img
          className="object-contain mx-auto w-36 rounded-2xl bg-gray-300 p-4 sm:mx-0 sm:w-32"
          src={item.img}
          alt={item.name}
        />

        <div className="flex w-full flex-col gap-2">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold xl:text-2xl">{item.name}</h1>
            <button
              type="button"
              aria-label={`Remove ${item.name} from cart`}
              onClick={() =>
                dispatch({ type: "REMOVE_FROM_CART", payload: item.id })
              }
            >
              <Trash2 className="cursor-pointer text-2xl text-red-600"/>
            </button>
          </div>

          <div className="flex gap-3 text-sm">
            <span className="font-semibold">Size:</span>
            <span className="text-gray-600">{item.size}</span>
          </div>

          <div className="flex gap-3 text-sm">
            <span className="font-semibold">Color:</span>
            <span className="text-gray-600">{item.color}</span>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <h1 className="text-2xl font-semibold xl:text-3xl">${item.price}</h1>
            <div className="flex h-11 items-center gap-4 rounded-3xl bg-gray-50 px-4">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() =>
                  dispatch({ type: "DECREMENT", payload: item.id })
                }
              >
                <Minus className="cursor-pointer text-xl"/>
              </button>
              <span>{item.quantity}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() =>
                  dispatch({ type: "INCREMENT", payload: item.id })
                }
              >
                <Plus />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
