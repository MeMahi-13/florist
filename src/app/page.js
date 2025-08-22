import Banner from "./components/Banner";
import ProductsSection from "./products/page";



export default function Home() {
  return (
    <div>
      <div className="pb-10 p-5">
        <Banner />
      </div>
     <div className="max-w-7xl mx-auto">
       <ProductsSection />
     </div>
    </div>
  );
}
