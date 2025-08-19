import DataImage from "./data";

function App() {
  return (
    <>
      <div className="hero grid md:grid-cols-2 items-center pt-10 xl:gap-0 grid-cols-1">
        <div>
          <div className="flex items-center gap-3 mb-6 bg-zinc-800 w-fit p-4 rounded-2xl">
            <img
              src={DataImage.HeroImage}
              alt="Hero Image"
              className="w-10 rounded-md"
            />
            <q>
              The most common way people give up their power is by thinking they
              don’t have any 🐱‍👓
            </q>
          </div>
          <h1 className="text-5xl/tight font-bold mb-6">
            Hi, My Name is Louis Cornellia
          </h1>
          <p className="text-base/loose mb-6 opacity-50">
            Saya memiliki ketertarikan yang besar pada bidang Frontend
            Development, khususnya dalam membangun antarmuka pengguna yang
            interaktif, responsif, dan mudah digunakan. Ketelitian dalam detail
            desain serta kemampuan mengubah ide menjadi tampilan visual yang
            fungsional menjadi motivasi utama saya untuk terus mengembangkan
            keterampilan di bidang ini. Saya senang mempelajari teknologi
            terbaru seperti React, Tailwind CSS, dan Flutter, serta berkomitmen
            untuk terus meningkatkan kualitas kode dan pengalaman pengguna pada
            setiap proyek yang saya kerjakan.
          </p>
          <div className="flex items-center sm:gap-4 gap-2">
            <a
              href="#"
              className="bg-violet-700 p-3 rounded-2xl hover:bg-violet-600"
            >
              Download CV
              <i class="ri-download-2-line"></i>
            </a>
            <a
              href="#"
              className="bg-zinc-700 p-3 rounded-2xl hover:bg-zinc-600"
            >
              Lihat Projek
            </a>
          </div>
        </div>
        <img
          src={DataImage.HeroImage}
          alt="Hero Image"
          className="w-[500px] md:ml-auto"
        />
      </div>
      {/* Tentang */}
      <div className="tentang mt-32 py-10">
        <p>
          Hi, perkenalkan saya Louis Cornellia, seorang mahasiswa Bina Nusantara
          University yang memiliki minat dalam bidang UI/UX design dan frontend
          developing baik mobile maupun web. Saya percaya bahwa desain dan
          fungsionalitas harus berjalan beriringan, sehingga setiap proyek yang
          saya kembangkan tidak hanya terlihat menarik tetapi juga memberikan
          pengalaman pengguna yang optimal.
        </p>
      </div>
      <img src={DataImage.HeroImage} alt="image" className="w-12 rounded-md" />
      {/* Tentang */}
    </>
  );
}

export default App;
