function FormMahasiswa({
  mahasiswa,
  handleMahasiswa,
  submitMahasiswa,
  resetMahasiswa,
  hasil,
}) {
  return (
    <section className="form-card">
      <h2>1. Form Data Mahasiswa</h2>
      <form onSubmit={submitMahasiswa}>
        <div className="form-group">
          <label htmlFor="mhs-nama">Nama Lengkap</label>
          <input
            id="mhs-nama"
            type="text"
            name="nama"
            placeholder="Masukkan nama lengkap"
            value={mahasiswa.nama}
            onChange={handleMahasiswa}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="mhs-nim">NIM</label>
          <input
            id="mhs-nim"
            type="text"
            name="nim"
            placeholder="Masukkan NIM"
            value={mahasiswa.nim}
            onChange={handleMahasiswa}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="mhs-email">Email</label>
          <input
            id="mhs-email"
            type="email"
            name="email"
            placeholder="contoh@mahasiswa.ac.id"
            value={mahasiswa.email}
            onChange={handleMahasiswa}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="mhs-prodi">Program Studi</label>
          <select
            id="mhs-prodi"
            name="prodi"
            value={mahasiswa.prodi}
            onChange={handleMahasiswa}
            required
          >
            <option value="">-- Pilih Program Studi --</option>
            <option value="Teknik Informatika">Teknik Informatika</option>
            <option value="Sistem Informasi">Sistem Informasi</option>
            <option value="Teknologi Informasi">Teknologi Informasi</option>
            <option value="Manajemen Informatika">Manajemen Informatika</option>
            <option value="Ilmu Komputer">Ilmu Komputer</option>
          </select>
        </div>

        <div className="form-group">
          <label>Jenis Kelamin</label>
          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio"
                name="gender"
                value="Laki-laki"
                checked={mahasiswa.gender === 'Laki-laki'}
                onChange={handleMahasiswa}
                required
              />
              <span>Laki-laki</span>
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="gender"
                value="Perempuan"
                checked={mahasiswa.gender === 'Perempuan'}
                onChange={handleMahasiswa}
                required
              />
              <span>Perempuan</span>
            </label>
          </div>
        </div>

        <div className="button-group">
          <button type="submit" className="btn-submit">
            Simpan Data
          </button>
          <button
            type="button"
            className="btn-reset"
            onClick={resetMahasiswa}
          >
            Reset
          </button>
        </div>
      </form>

      {hasil && (
        <div className="hasil">
          <h3>Hasil Input Data Mahasiswa</h3>
          <p>
            <strong>Nama:</strong> {hasil.nama}
          </p>
          <p>
            <strong>NIM:</strong> {hasil.nim}
          </p>
          <p>
            <strong>Email:</strong> {hasil.email}
          </p>
          <p>
            <strong>Program Studi:</strong> {hasil.prodi}
          </p>
          <p>
            <strong>Jenis Kelamin:</strong> {hasil.gender}
          </p>
        </div>
      )}
    </section>
  );
}

export default FormMahasiswa;
