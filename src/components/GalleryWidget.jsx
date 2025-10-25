// import React, { useState, useRef } from "react";

// const initial = [
//   "https://picsum.photos/id/1011/500/400",
//   "https://picsum.photos/id/1016/500/400",
//   "https://picsum.photos/id/1025/500/400",
//   "https://picsum.photos/id/1035/500/400",
//   "https://picsum.photos/id/1045/500/400"
// ];

// export default function GalleryWidget() {
//   const [images, setImages] = useState(initial);
//   const [activeIndex, setActiveIndex] = useState(null);
//   const [hoverIndex, setHoverIndex] = useState(null);
//   const rowRef = useRef();
//   const visibleCount = 3;
//   const fileInputRef = useRef();

//   // Upload image
//   const triggerUpload = () => fileInputRef.current.click();
//   const handleFileChange = (e) => {
//     const files = e.target.files;
//     if (files && files[0]) {
//       const reader = new FileReader();
//       reader.onload = (event) => setImages((s) => [event.target.result, ...s]);
//       reader.readAsDataURL(files[0]);
//     }
//     e.target.value = null;
//   };

//   const selectImage = (i) => setActiveIndex(i);
//   const goPrev = () => rowRef.current?.scrollBy({ left: -rowRef.current.offsetWidth / visibleCount, behavior: "smooth" });
//   const goNext = () => rowRef.current?.scrollBy({ left: rowRef.current.offsetWidth / visibleCount, behavior: "smooth" });

//   return (
//     <div className="relative rounded-3xl bg-gray-900 p-6 shadow-2xl max-w-full">
//       {/* Hidden file input */}
//       <input type="file" accept="image/*" ref={fileInputRef} className="hidden" onChange={handleFileChange} />

//       {/* Header + controls */}
//       <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
//         <div className="rounded-full bg-black/70 px-4 py-1 text-sm font-semibold text-white shadow-md">Gallery</div>

//         <div className="flex items-center gap-3 flex-wrap">
//           <button
//             onClick={triggerUpload}
//             className="btn-pill bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-indigo-600 hover:to-purple-600 text-white px-4 py-2 rounded-full shadow-lg transition-all"
//           >
//             + ADD IMAGE
//           </button>

//           {/* Arrows next to Add Image */}
//           <button
//             onClick={goPrev}
//             className="w-12 h-12 rounded-full bg-white/20 shadow-lg flex items-center justify-center hover:bg-white/50 transition text-black font-bold text-2xl"
//           >
//             ←
//           </button>

//           <button
//             onClick={goNext}
//             className="w-12 h-12 rounded-full bg-white/20 shadow-lg flex items-center justify-center hover:bg-white/50 transition text-black font-bold text-2xl"
//           >
//             →
//           </button>
//         </div>
//       </div>

//       {/* Image carousel */}
//       <div ref={rowRef} className="flex gap-6 overflow-x-auto pb-4 hide-scrollbar" style={{ scrollSnapType: "x mandatory" }}>
//         {images.map((src, i) => {
//           const isActive = i === activeIndex;
//           const isHovered = i === hoverIndex;

//           return (
//             <div
//               key={i}
//               onClick={() => selectImage(i)}
//               onMouseEnter={() => setHoverIndex(i)}
//               onMouseLeave={() => setHoverIndex(null)}
//               className="flex-none transform transition-all duration-300 cursor-auto"
//               style={{ scrollSnapAlign: "center", width: `calc(100% / ${visibleCount} - 1.5rem)` }}
//             >
//               <img
//                 src={src}
//                 alt={`img-${i}`}
//                 className={`rounded-2xl object-cover transition-all duration-500
//                   ${isActive || isHovered ? "grayscale-0 scale-105 shadow-2xl" : "grayscale scale-100"}
//                   ${isActive ? "-rotate-15" : ""}
//                 `}
//               />
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }


import React, { useState, useRef } from "react";

const initial = [
  "https://picsum.photos/id/1011/500/400",
  "https://picsum.photos/id/1016/500/400",
  "https://picsum.photos/id/1025/500/400",
  "https://picsum.photos/id/1035/500/400",
  "https://picsum.photos/id/1045/500/400"
];

export default function GalleryWidget() {
  const [images, setImages] = useState(initial);
  const [activeIndex, setActiveIndex] = useState(null);
  const [hoverIndex, setHoverIndex] = useState(null);
  const rowRef = useRef();
  const visibleCount = 3;
  const fileInputRef = useRef();

  // Upload image
  const triggerUpload = () => fileInputRef.current.click();
  const handleFileChange = (e) => {
    const files = e.target.files;
    if (files && files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => setImages((s) => [event.target.result, ...s]);
      reader.readAsDataURL(files[0]);
    }
    e.target.value = null;
  };

  const selectImage = (i) => setActiveIndex(i);
  const goPrev = () => rowRef.current?.scrollBy({ left: -rowRef.current.offsetWidth / visibleCount, behavior: "smooth" });
  const goNext = () => rowRef.current?.scrollBy({ left: rowRef.current.offsetWidth / visibleCount, behavior: "smooth" });

  return (
    <div className="relative rounded-3xl bg-[#1a1d29] p-6 shadow-2xl max-w-full border border-gray-800">
      {/* Hidden file input */}
      <input type="file" accept="image/*" ref={fileInputRef} className="hidden" onChange={handleFileChange} />

      {/* Header + controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
        <div className="rounded-full bg-[#0f1117] px-4 py-1 text-sm font-semibold text-gray-300 shadow-md border border-gray-800">
          Gallery
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={triggerUpload}
            className="btn-pill bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 text-gray-200 px-4 py-2 rounded-full shadow-lg transition-all border border-gray-700"
          >
            + ADD IMAGE
          </button>

          {/* Arrows next to Add Image */}
          <button
            onClick={goPrev}
            className="w-12 h-12 rounded-full bg-[#0f1117] shadow-lg flex items-center justify-center hover:bg-gray-800 transition text-gray-300 font-bold text-2xl border border-gray-800"
          >
            ←
          </button>

          <button
            onClick={goNext}
            className="w-12 h-12 rounded-full bg-[#0f1117] shadow-lg flex items-center justify-center hover:bg-gray-800 transition text-gray-300 font-bold text-2xl border border-gray-800"
          >
            →
          </button>
        </div>
      </div>

      {/* Image carousel */}
      <div ref={rowRef} className="flex gap-6 overflow-x-auto pb-4 hide-scrollbar" style={{ scrollSnapType: "x mandatory" }}>
        {images.map((src, i) => {
          const isActive = i === activeIndex;
          const isHovered = i === hoverIndex;

          return (
            <div
              key={i}
              onClick={() => selectImage(i)}
              onMouseEnter={() => setHoverIndex(i)}
              onMouseLeave={() => setHoverIndex(null)}
              className="flex-none transform transition-all duration-300 cursor-auto"
              style={{ scrollSnapAlign: "center", width: `calc(100% / ${visibleCount} - 1.5rem)` }}
            >
              <img
                src={src}
                alt={`img-${i}`}
                className={`rounded-2xl object-cover transition-all duration-500 border border-gray-800
                  ${isActive || isHovered ? "grayscale-0 scale-105 shadow-2xl" : "grayscale scale-100"}
                  ${isActive ? "-rotate-15" : ""}
                `}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
