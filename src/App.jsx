import Header from "./components/Header";
import Menu from "./components/Menu";
import Side from "./components/Side";
import Content from "./components/Content";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="w-full h-screen bg-[#B5E61D] border-[5px] border-black p-2 flex flex-col gap-2">
      <Header />

      <Menu />
      <main className="flex flex-1 gap-2">
        <div className="w-[20%] flex flex-col">
          <div className="h-full overflow-auto">
            <Side />
          </div>
        </div>

        <div className="w-[80%] h-full overflow-auto">
          <Content />
        </div>
      </main>

      <Footer />
    </div>
  );
}
