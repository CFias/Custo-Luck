import SearchBar from "../../components/ClientPage/ClientPage";
// import ProductGrid from "../components/ClientPage/ProductGrid";
import "./styles.css";

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1 className="home-title">Custos operacionais - Luck SSA</h1>
        <div className="home-main">
          <SearchBar />
        </div>
        {/* <ProductGrid /> */}
      </div>
    </div>
  );
}
