import Header from "@/components/site/Header";
import Stage from "@/components/site/Stage";
import WorkIndex from "@/components/site/WorkIndex";
import Studio from "@/components/site/Studio";
import Footer from "@/components/site/Footer";

export default function Home() {
  return (
    <div id="top" className="mx-auto max-w-[1600px]">
      <Header />
      <main>
        <Stage />
        <WorkIndex />
        <Studio />
      </main>
      <Footer />
    </div>
  );
}
