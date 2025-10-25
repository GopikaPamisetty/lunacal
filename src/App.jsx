import ProfileWidget from "./components/ProfileWidget";
import GalleryWidget from "./components/GalleryWidget";

function App() {
  return (
    <div className="flex min-h-screen bg-[#1E1E1E] text-white">
      <div className="w-1/2"></div>
      <div className="w-1/2 flex flex-col items-center justify-center gap-8 p-8">
        <ProfileWidget />
        <GalleryWidget />
      </div>
    </div>
  );
}

export default App;
