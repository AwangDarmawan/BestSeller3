import { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";
import { toast } from "react-toastify";
import { CreatePesan } from "../../Services/Api";

export default function RsvpForm({ PropfetchData }) {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    nama: "",
    pesan: "",
    kehadiran: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.nama.trim()) {
      return toast.error("Nama wajib diisi");
    }

    if (!form.pesan.trim()) {
      return toast.error("Ucapan wajib diisi");
    }

    if (!form.kehadiran) {
      return toast.error("Pilih konfirmasi kehadiran");
    }

    try {
      setLoading(true);

      await CreatePesan(form);
      await PropfetchData();

      toast.success("Ucapan berhasil dikirim");

      setForm({
        nama: "",
        pesan: "",
        kehadiran: "",
      });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="
        relative
        mt-4
        w-full
        space-y-2
      "
    >
      {/* ================================
          NAMA
      ================================= */}
      <input
        type="text"
        name="nama"
        value={form.nama}
        required
        onChange={handleChange}
        placeholder="Nama"
        className="
          h-9
          w-full
          rounded-[3px]
          border
          border-gray-100
          bg-white
          px-2.5
          font-sans
          text-[12px]
          text-gray-700
          outline-none
          placeholder:text-gray-400
          focus:border-gray-300
        "
      />

      {/* ================================
          UCAPAN
      ================================= */}
      <textarea
        rows={3}
        id="pesan"
        name="pesan"
        required
        value={form.pesan}
        onChange={handleChange}
        placeholder="Ucapan"
        className="
          w-full
          resize-none
          rounded-[3px]
          border
          border-gray-100
          bg-white
          px-2.5
          py-2
          font-sans
          text-[12px]
          leading-4
          text-gray-700
          outline-none
          placeholder:text-gray-400
          focus:border-gray-300
        "
      />

      {/* ================================
          KEHADIRAN
      ================================= */}
      <select
        name="kehadiran"
        value={form.kehadiran}
        onChange={handleChange}
        required
        className="
          h-9
          w-full
          appearance-none
          rounded-[3px]
          border
          border-gray-100
          bg-white
          px-2.5
          font-sans
          text-[12px]
          text-black
          outline-none
          focus:border-gray-300
        "
      >
        <option value="">
          Konfirmasi Kehadiran
        </option>

        <option value="Ya">
          Hadir
        </option>

        <option value="Mungkin">
          Mungkin Hadir
        </option>

        <option value="Tidak">
          Tidak Hadir
        </option>
      </select>

      {/* ================================
          BUTTON
      ================================= */}
      <button
        type="submit"
        disabled={loading}
        className="
          flex
          h-9
          w-full
          items-center
          justify-center
          gap-1.5
          rounded-[2px]
          bg-[#730000]
          px-2
          font-sans
          text-[15px]
          font-semibold
          text-white
          transition
          duration-200
          hover:bg-[#570000]
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        {loading ? (
          "Mengirim..."
        ) : (
          <>
            <FaPaperPlane size={10} />
            Kirim
          </>
        )}
      </button>
    </form>
  );
}