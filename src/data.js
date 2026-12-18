// TODO: ubah semua isi di file ini dengan datamu sendiri.

export const profile = {
  nameLines: ['Pande Kadek', 'Surya Dwi', 'Saputra'],
  intro:
    'Mahasiswa Informatika Universitas Udayana yang berfokus pada pengembangan front-end, dengan pengalaman membangun aplikasi web dan sistem berbasis data.',
  email: 'pandesurya225@gmail.com',
  cv: '/cv.pdf', // taruh file CV di folder public/ dengan nama cv.pdf
  github: 'https://github.com/Panskrtt',
  instagram: 'https://www.instagram.com/pandessrya/',
}

export const about = [
  'Saya mahasiswa Informatika di Universitas Udayana. Fokus saya ada di front-end: membuat antarmuka yang responsif, jelas, dan nyaman dipakai. Untuk sisi server dan data, saya terbiasa dengan PHP, Laravel, dan MySQL.',
  'Selain proyek web, saya pernah mengerjakan sistem prediksi churn dengan Fuzzy C-Means dan model ontologi pariwisata Bali. Saya senang mempelajari teknologi baru dan terbuka untuk magang maupun kolaborasi project.',
]

export const projects = [
  {
    title: 'Antrein',
    meta: 'Project kelompok',
    desc: 'Sistem manajemen antrean berbasis web. Saya merancang antarmuka dan alur pengguna dengan pendekatan User-Centered Design, lalu ikut menguji aplikasi dan mengevaluasi kegunaannya.',
    stack: 'PHP, MySQL, HTML, CSS, JavaScript, Git',
    image: '/projects/antrein.png',
    repo: 'https://github.com/aryadign/Antrein-Project',
  },
  {
    title: 'Churn-Detector',
    meta: 'Project kelompok',
    desc: 'Sistem prediksi churn pelanggan dan penilaian risiko. Saya mengerjakan segmentasi pelanggan dengan Fuzzy C-Means dan logika fuzzy, ikut mengevaluasi model, serta men-deploy aplikasinya.',
    stack: 'Python, Scikit-learn, Fuzzy C-Means, Fuzzy Sugeno, MySQL',
    image: '/projects/churn-detector.png',
    repo: 'https://github.com/Panskrtt/Churn-Detector',
  },
  {
    title: 'Wisata Bali Ontology',
    meta: 'Proyek riset',
    desc: 'Model representasi pengetahuan pariwisata Bali berbasis Semantic Web. Saya merancang kelas, properti, dan relasinya di Protégé, lalu menulis query SPARQL untuk menelusuri informasi wisata berdasarkan kriteria tertentu.',
    stack: 'Protégé, OWL, SPARQL, Semantic Web',
    image: '/projects/wisata-bali-ontology.png',
  },
]

export const skills = [
  ['Bahasa', 'JavaScript, PHP, HTML, CSS'],
  ['Framework & library', 'Laravel, React.js, Tailwind CSS'],
  ['Runtime', 'Node.js'],
  ['Database', 'MySQL'],
  ['Tools', 'Git, GitHub, Vite, Figma'],
  ['Konsep', 'Responsive Web Design'],
]

export const education = [
  {
    period: '2024 – sekarang',
    school: 'Universitas Udayana, Bali',
    detail:
      'S1 Informatika (FMIPA). Fokus pada pengembangan perangkat lunak dan web; pengalaman front-end, back-end, dan fullstack lewat project perkuliahan.',
  },
  {
    period: '2021 – 2024',
    school: 'SMA Negeri 1 Sukawati, Bali',
    detail: 'Jurusan Matematika dan Ilmu Pengetahuan Alam.',
  },
]
