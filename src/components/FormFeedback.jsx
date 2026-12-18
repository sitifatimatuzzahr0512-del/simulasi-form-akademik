function FormFeedback({
  feedback,
  handleFeedback,
  submitFeedback,
  resetFeedback,
  hasil,
}) {
  return (
    <section className="form-card">
      <h2>3. Form Kritik dan Saran</h2>
      <form onSubmit={submitFeedback}>
        <div className="form-group">
          <label htmlFor="feedback-nama">Nama</label>
          <input
            id="feedback-nama"
            type="text"
            name="nama"
            placeholder="Masukkan nama Anda"
            value={feedback.nama}
            onChange={handleFeedback}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="feedback-penilaian">Penilaian Layanan</label>
          <select
            id="feedback-penilaian"
            name="penilaian"
            value={feedback.penilaian}
            onChange={handleFeedback}
            required
          >
            <option value="">-- Pilih Penilaian Layanan --</option>
            <option value="Sangat Baik">Sangat Baik</option>
            <option value="Baik">Baik</option>
            <option value="Cukup">Cukup</option>
            <option value="Kurang">Kurang</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="feedback-pesan">Kritik dan Saran</label>
          <textarea
            id="feedback-pesan"
            name="pesan"
            rows="4"
            placeholder="Tuliskan kritik dan saran Anda untuk layanan akademik"
            value={feedback.pesan}
            onChange={handleFeedback}
            required
          />
        </div>

        <div className="button-group">
          <button type="submit" className="btn-submit">
            Kirim Feedback
          </button>
          <button type="button" className="btn-reset" onClick={resetFeedback}>
            Reset
          </button>
        </div>
      </form>

      {hasil && (
        <div className="hasil">
          <h3>Hasil Kritik dan Saran</h3>
          <p>
            <strong>Nama:</strong> {hasil.nama}
          </p>
          <p>
            <strong>Penilaian Layanan:</strong> {hasil.penilaian}
          </p>
          <p>
            <strong>Kritik dan Saran:</strong> {hasil.pesan}
          </p>
        </div>
      )}
    </section>
  );
}

export default FormFeedback;
