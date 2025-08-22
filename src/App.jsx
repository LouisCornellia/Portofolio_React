import DataImage from "./data";
import { listTools, listProyek } from "./data";

function App() {
  return (
    <>
      <div className="hero pt-[100px] space-y-8">
        {/* Mobile: Stack vertically, Desktop: Side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 lg:gap-12">
          {/* Text Content */}
          <div className="animate__animated animate__fadeInUp animate__delay-3s space-y-6">
            <div className="flex items-start gap-3 bg-zinc-800 w-fit p-4 rounded-2xl">
              <img
                src={DataImage.HeroImage}
                alt="Hero Image"
                className="w-10 h-10 rounded-md flex-shrink-0 object-cover"
                loading="lazy"
              />
              <q className="text-sm sm:text-base leading-relaxed">
                The most common way people give up their power is by thinking
                they don't have any 🐱‍👓
              </q>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Hi, I'm Louis Cornellia
            </h1>

            <p className="text-sm sm:text-base leading-relaxed opacity-60">
              Saya memiliki ketertarikan yang besar pada bidang Frontend
              Development, khususnya dalam membangun antarmuka pengguna yang
              interaktif, responsif, dan mudah digunakan. Ketelitian dalam
              detail desain serta kemampuan mengubah ide menjadi tampilan visual
              yang fungsional menjadi motivasi utama saya untuk terus
              mengembangkan keterampilan di bidang ini. Saya senang mempelajari
              teknologi terbaru seperti React, Tailwind CSS, dan Flutter, serta
              berkomitmen untuk terus meningkatkan kualitas kode dan pengalaman
              pengguna pada setiap proyek yang saya kerjakan.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
              <a
                href="#"
                className="bg-violet-700 px-4 py-3 rounded-2xl hover:bg-violet-600 transition-colors text-sm sm:text-base inline-flex items-center gap-2 min-w-fit"
              >
                Download CV
                <i className="ri-download-2-line"></i>
              </a>
              <a
                href="#"
                className="bg-zinc-700 px-4 py-3 rounded-2xl hover:bg-zinc-600 transition-colors text-sm sm:text-base min-w-fit"
              >
                Lihat Projek
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="flex justify-center md:justify-end">
            <div className="relative">
              <img
                src={DataImage.HeroImage}
                alt="Hero Image"
                className="w-72 sm:w-80 md:w-96 lg:w-[500px] h-auto object-cover rounded-2xl animate__animated animate__fadeInUp animate__delay-4s"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tentang */}
      <div className="tentang mt-32 py-10" id="tentang">
        <div
          className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-800 rounded-lg"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          <img
            src={DataImage.HeroImage}
            alt="image"
            className="w-12 rounded-md mb-7 sm:hidden"
            loading="lazy"
          />
          <p className="text-base/loose mb-8">
            Hi, perkenalkan saya Louis Cornellia, seorang mahasiswi Bina
            Nusantara University yang memiliki minat dalam bidang UI/UX design
            dan frontend developing baik mobile maupun web. Saya percaya bahwa
            desain dan fungsionalitas harus berjalan beriringan, sehingga setiap
            proyek yang saya kembangkan tidak hanya terlihat menarik tetapi juga
            memberikan pengalaman pengguna yang optimal.
          </p>
          <div className="flex items-center justify-between ">
            <img
              src={DataImage.HeroImage}
              alt="image"
              className="w-12 rounded-md sm:block
              hidden"
            />
            <div className="flex items-center gap-6">
              <div>
                <h1 className="text-4xl mb-1">
                  2 <span className="text-violet-500">+</span>
                </h1>
                <p>Projek Selesai</p>
              </div>
              <div>
                <h1 className="text-4xl mb-1">
                  1 <span className="text-violet-500">+</span>
                </h1>
                <p>Tahun Pengalaman</p>
              </div>
            </div>
          </div>
        </div>
        {/* Tools used */}
        <div
          className="tools mt-32"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          <h1 className="text-4xl/snug font-bold mb-4">Tools yang dipakai</h1>
          <p className="xl:w-2/2 lg:w-2/4 md:w-2/3 text-base/loose opacity-50">
            Berikut ini beberapa tools yang biasa saya pakai untuk membuat UI/UX
            design, mobile application developing, dan web application
            developing
          </p>
          <div className="tools-box mt-14 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
            {listTools.map((tool) => (
              <div
                className="flex items-center gap-4 p-3 border border-zinc-600  rounded-md hover:bg-zinc-800 group"
                key={tool.id}
                data-aos="fade-up"
                data-aos-duration="500"
                data-aos-delay={tool.dad}
              >
                <img
                  src={tool.gambar}
                  alt="tools image"
                  className="w-14 bg-zinc-800 p-1 group-hover:bg-zinc-900"
                />
                <div>
                  <h4 className="font-bold">{tool.nama}</h4>
                  <p className="opacity-50">{tool.ket}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Tentang */}

      {/* Projek */}
      <div
        className="projek mt-30 py-10"
        id="projek"
        data-aos="fade-up"
        data-aos-duration="1000"
      >
        <h1 className="text-center text-4xl font-bold mb-2">Projek</h1>
        <p
          className="text-base/loose text-center opacity-50"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="300"
        >
          Berikut ini beberapa projek yang telah saya buat
        </p>
        <div className="projek-box mt-14 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1  gap-4">
          {listProyek.map((projek) => (
            <div
              key={projek.id}
              className="p-5  bg-zinc-800 rounded-md"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay={projek.dad}
            >
              <img src={projek.gambar} alt="project image" loading="lazy" />
              <div>
                <h1 className="text-2xl font-bold my-4">{projek.nama}</h1>
                <p className="text-base/loose mb-4">{projek.desk}</p>
                <div className="flex flex-wrap gap-2">
                  {projek.tools.map((toolss, index) => (
                    <p
                      className="py-1 px-3 border border-zinc-500 bg-zinc-500 rounded-md font-semibold"
                      key={index}
                    >
                      {toolss}
                    </p>
                  ))}
                </div>
                <div className="mt-5 text-center">
                  <a
                    href="#"
                    className="bg-violet-700 p-3 rounded-lg block border border-zinc-500 hover:bg-violet-500"
                  >
                    Lihat Disini
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Projek */}

      {/* Kontak */}
      <div className="kontak mt-30 sm:p-10 p-0" id="kontak">
        <h1 className="text-4xl mb-2 font-bold text-center">Kontak</h1>
        <p className="text-base/loose text-center mb-10 opacity-50">
          Silakan Hubungi saya
        </p>
        <form
          action="https://formsubmit.co/lcornellia25@gmail.com"
          className="bg-zinc-800 p-10 sm:w-fit w-full mx-auto rounded-md"
          autoComplete="off"
          method="POST"
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Nama Lengkap</label>
              <input
                type="text"
                name="nama"
                placeholder="Masukkan Nama"
                className="border border-zinc-500 p-2 rounded-md"
                required
              ></input>
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Masukkan Email"
                className="border border-zinc-500 p-2 rounded-md"
                required
              ></input>
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-semibold">Pesan</label>
              <textarea
                name="pesan"
                id="pesan"
                cols="45"
                rows="7"
                placeholder="Pesan..."
                className="border border-zinc-500 p-2 rounded-md"
                required
              ></textarea>
            </div>
            <div className="text-center  rounded-md p-2">
              <button
                type="submit"
                className="bg-violet-700 p-2 rounded-lg block w-full hover:bg-violet-500"
              >
                Kirim Pesan
              </button>
            </div>
          </div>
        </form>
      </div>
      {/* Kontak */}
    </>
  );
}

export default App;
