import type { CareTopic } from '../types/content'
import { IMG } from './media'

export const CARE_TOPICS: CareTopic[] = [
  {
    slug: 'light',
    number: '01',
    title: 'Kenali cahaya.',
    italicWord: 'cahaya.',
    summary:
      'Setiap tanaman butuh cahaya yang berbeda. Cek dulu tempatnya sebelum menanam.',
    image: {
      src: IMG.yellowFlowers,
      alt: 'Foto ilustrasi bunga di bawah sinar matahari',
      focal: 'center 45%',
      illustrative: true,
    },
    tips: [
      'Bedakan sinar matahari langsung, cahaya terang tidak langsung, dan tempat teduh.',
      'Amati bayangan di taman pada pagi, siang, dan sore.',
      'Pilih tanaman yang cocok dengan tempatnya.',
      'Putar pot seperempat putaran tiap minggu agar tumbuh merata.',
    ],
  },
  {
    slug: 'water',
    number: '02',
    title: 'Siram secukupnya.',
    italicWord: 'secukupnya.',
    summary:
      'Terlalu banyak air lebih sering membuat tanaman mati. Cek tanah dulu sebelum menyiram.',
    image: {
      src: IMG.seedlings,
      alt: 'Foto ilustrasi bibit muda di wadah semai',
      focal: 'center 50%',
      illustrative: true,
    },
    tips: [
      'Cek kelembapan tanah dengan jari atau lidi.',
      'Siram sampai air keluar dari pot, lalu tunggu permukaan tanah kering.',
      'Siram pagi hari agar daun kering sebelum malam.',
      'Buang air di tatakan pot. Akar juga butuh udara.',
    ],
  },
  {
    slug: 'soil',
    number: '03',
    title: 'Mulai dari tanah.',
    italicWord: 'tanah.',
    summary:
      'Akar bernapas dan minum lewat tanah. Tanah yang gembur dan tidak becek membuat tanaman sehat.',
    image: {
      src: IMG.soilScoop,
      alt: 'Foto ilustrasi sekop dan tanah gembur siap tanam',
      focal: 'center 50%',
      illustrative: true,
    },
    tips: [
      'Pilih media tanam yang lembap tapi tidak becek.',
      'Tambahkan kompos agar tanah lebih subur.',
      'Tutup permukaan tanah dengan mulsa agar tidak cepat kering.',
      'Ganti pot jika akar sudah keluar dari lubang pot.',
    ],
  },
  {
    slug: 'maintenance',
    number: '04',
    title: 'Rawat dan amati.',
    italicWord: 'amati.',
    summary:
      'Perawatan terbaik itu kecil tapi rutin: lap daun, pangkas, dan cek bagian bawah daun.',
    image: {
      src: IMG.shelfPlants,
      alt: 'Foto ilustrasi tanaman pot tersusun di rak',
      focal: 'center 50%',
      illustrative: true,
    },
    tips: [
      'Cek bawah daun dan batang tiap minggu dari hama.',
      'Pangkas pucuk dan buang bunga layu agar tumbuh tunas baru.',
      'Lap daun pelan-pelan agar bisa menyerap cahaya.',
      'Bersihkan gunting setiap pindah tanaman agar penyakit tidak menular.',
    ],
  },
]

export const CARE_PRINCIPLES = [
  {
    number: '01',
    title: 'Amati dulu',
    text: 'Lihat tunas, warna daun, dan kelembapan tanah sebelum bertindak.',
  },
  {
    number: '02',
    title: 'Tanaman cocok, tempat tepat',
    text: 'Pilih tanaman yang sesuai dengan cahaya, air, dan ruang yang ada.',
  },
  {
    number: '03',
    title: 'Suburkan tanah',
    text: 'Kompos dan mulsa lebih baik daripada solusi instan.',
  },
  {
    number: '04',
    title: 'Siram akarnya',
    text: 'Siram sesuai kebutuhan, bukan sekadar ikut jadwal.',
  },
]
