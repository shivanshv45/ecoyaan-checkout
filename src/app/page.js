import CartPage from "@/components/CartPage";
import cartData from "@/lib/cartData";

export default function Home() {
  return <CartPage cartData={cartData} />;
}
